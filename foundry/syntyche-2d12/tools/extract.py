#!/usr/bin/env python3
"""Read the generic Descriptors, Playbooks, Focuses and adversaries from the Typst source and write JSON.

Writes descriptors.json, playbooks.json, focuses.json, adversaries.json,
adversary-rules.json (the Rank and Role tables), references.json (where each
@label points in the book and its web edition) and report.txt for review. A Focus that
requires an Optional Module goes in focuses-module-<letter>.json instead, to
ship with that module's add-on. The JSON is generated: fix the Typst source and run this again, don't edit it by hand.

Wording is never changed. Markup becomes HTML, and @label references become
{{ref:label}} tokens, or {{ref:label|supplement}} where the source sets one.
Any text the parser doesn't recognise is a problem in the report, and the
script then exits with status 1.

Usage: python3 foundry/syntyche-2d12/tools/extract.py [--source DIR] [--out DIR]
Needs Python 3.9 or later and nothing else.
"""
import argparse
import html
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PLAYBOOKS = ['5.3-bellator', '5.4-furcifer', '5.5-savant', '5.6-interlocutor', '5.7-explorator', '5.8-adept']
FOCUSES = ['6.3-combat', '6.4-stealth-and-precision', '6.5-knowledge', '6.6-social', '6.7-wilderness', '6.8-weird']
FIELDS = ['trigger', 'cost', 'benefit', 'limit']
TIERS = {'playbook': ['1', '2', '3', '4', '5', '6', '7', '8', '◆'], 'focus': ['1', '2a', '2b', '3a', '3b']}
HEADER = {'Base pools (Sōm / Mēt / Psy / Pne)': 'pools', 'Edge': 'edge', 'Anchor skill': 'anchorSkill',
          'Suggested skills': 'suggestedSkills', 'XP trigger': 'xpTrigger'}
POOLS = {'Sōma': 'soma', 'Mētis': 'metis', 'Psychē': 'psyche', 'Pneuma': 'pneuma'}
DESCRIPTOR = {'Identity': 'identity', 'Pool': 'pool', 'Suggested Instinct': 'instinct', 'Hook': 'hook'}
WEB = 'https://syntyche.skroxiousdm.com/'
WEB_CHAPTERS = {'core': 'core-rules', 'pb': 'generic-playbooks', 'foc': 'generic-focuses', 'adv': 'running-syntyche'}  # By the start of the label.
RANKS = {'Minion group': 'minionGroup', 'Minor': 'minor', 'Established': 'established', 'Great': 'great', 'Paramount': 'paramount'}
RATINGS = ['attack', 'defend', 'feint', 'maneuver', 'other']
SOFT_HYPHEN = '\u00ad'


class ParseError(Exception):
    pass


class Report:
    def __init__(self):
        self.problems, self.notes, self.refs, self.skipped = [], [], [], []


def closing(text, start):
    """Return the index of the bracket that closes the one at start."""
    pairs, stack, i = {'[': ']', '(': ')'}, [], start
    while i < len(text):
        c = text[i]
        in_content = stack and stack[-1] == ']'
        if c == '\\':
            i += 2
            continue
        if not in_content and c == '"':
            i = text.index('"', i + 1)
        elif c == '[' or (c == '(' and not in_content):
            stack.append(pairs[c])
        elif c == '(' and re.search(r'#[\w.]+$', text[:i][-40:]):
            stack.append(')')  # A function call inside content, such as #ability(
        elif stack and c == stack[-1]:
            stack.pop()
            if not stack:
                return i
        i += 1
    raise ParseError('unclosed bracket: ' + text[start:start + 60])


def arguments(text):
    """Yield (name, value) for each argument of a call, and ('//', text) for comments."""
    i = 0
    while i < len(text):
        if text[i] in ' \t\n,':
            i += 1
        elif text.startswith('//', i):
            end = (text + '\n').index('\n', i)
            yield '//', text[i + 2:end].strip()
            i = end
        else:
            named = re.match(r'([a-z]+):\s*', text[i:])
            name = named[1] if named else ''
            i += named.end() if named else 0
            start = i
            while i < len(text) and text[i] != ',':
                i = closing(text, i) + 1 if text[i] in '([' else i + 1
            value = text[start:i].strip()
            is_content = value.startswith('[') and closing(value, 0) == len(value) - 1
            yield name, value[1:-1] if is_content else value


def to_html(text, refs):
    """Convert one piece of Typst content to HTML without changing its wording."""
    out, i, text = [], 0, text.strip().replace(SOFT_HYPHEN, '')
    while i < len(text):
        mark = re.match(r'#(strong|emph)\[', text[i:])
        ref = re.match(r'@([a-z][\w-]*)(?:\[([^\]]*)\])?', text[i:])
        if mark:
            end = closing(text, i + mark.end() - 1)
            tag = {'strong': 'strong', 'emph': 'em'}[mark[1]]
            out.append(f'<{tag}>{to_html(text[i + mark.end():end], refs)}</{tag}>')
            i = end + 1
            i += text[i:i + 1] == ';'  # Typst reads this as the end of the call and prints nothing.
        elif ref:
            refs.append(ref[1])
            out.append('{{ref:%s%s}}' % (ref[1], '' if ref[2] is None else '|' + ref[2]))
            i += ref.end()
        elif text[i] == '\\':
            if i + 1 == len(text) or text[i + 1].isspace():
                out.append('<br>')
                i += 1 + len(re.match(r'\s*', text[i + 1:])[0])
            else:
                out.append(html.escape(text[i + 1], quote=False))
                i += 2
        elif text[i] in '#*_$`~':
            raise ParseError('unknown markup: ' + text[i:i + 60])
        elif text.startswith('---', i):
            out.append('—')
            i += 3
        elif text.startswith('--', i):
            out.append('–')
            i += 2
        elif text[i].isspace():
            space = re.match(r'\s+', text[i:])[0]
            out.append('</p><p>' if space.count('\n') > 1 else ' ')
            i += len(space)
        else:
            out.append(html.escape(text[i], quote=False))
            i += 1
    return ''.join(out)


def plain(text):
    """Convert content that must hold no emphasis, such as a name, to plain text."""
    refs = []
    value = html.unescape(to_html(text, refs))
    if refs or re.search(r'</?(strong|em|p|br)>', value):
        raise ParseError('expected plain text: ' + text[:60])
    return value


def slug(text):
    text = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', text.replace("'", '')).strip('-')


def named_modules(text):
    """List the Optional Modules a text names, including both in "Module C or E"."""
    found = re.findall(r'\bModules? ([A-Z](?:(?:, (?:and |or )?| and | or )[A-Z])*)\b', text)
    return sorted({letter for group in found for letter in re.findall(r'\b[A-Z]\b', group)})


def edge_options(text):
    """List every starting Edge the rule allows, such as "Sōma 2, plus 1 in Mētis or Pneuma"."""
    fixed, free = re.fullmatch(r'(.+), plus 1 in (.+)', text).groups()
    options = []
    for start in fixed.split(' or '):
        note = re.search(r' \((.+)\)$', start)
        edge = {POOLS[name]: int(points) for name, points in re.findall(r'(\w+) (\d)', start[:note.start()] if note else start)}
        choices = {'any pool': list(POOLS.values()), 'any other pool': [p for p in POOLS.values() if p not in edge]}
        for pool in choices.get(free) or [POOLS[name] for name in free.split(' or ')]:
            options.append({'note': note[1] if note else '', 'edge': {**dict.fromkeys(POOLS.values(), 0), **edge, pool: edge.get(pool, 0) + 1}})
    if any(sum(o['edge'].values()) != 3 or max(o['edge'].values()) > 2 for o in options):
        raise ParseError('Edge isn\'t 3 points with at most 2 in a pool: ' + text)
    return options


class Section:
    """A stretch of source. Text is crossed off as it is read; residue() is what's left."""

    def __init__(self, text, where):
        self.text, self.where, self.left = text, where, text

    def take(self, start, end):
        self.left = self.left[:start] + re.sub(r'[^\n]', ' ', self.left[start:end]) + self.left[end:]
        return self.text[start:end]

    def match(self, pattern):
        found = re.search(pattern, self.left, re.S | re.M)
        if found:
            self.take(*found.span())
        return found

    def content(self, pattern):
        """Take pattern, which ends at an opening bracket, and return what is inside."""
        found = re.search(pattern, self.left, re.S | re.M)
        if not found:
            return None
        end = closing(self.text, found.end() - 1)
        self.take(found.start(), end + 1)
        return self.text[found.end():end]

    def table(self):
        found = re.search(r'#figure\(\s*\[#table\(', self.left)
        if not found:
            raise ParseError(f'{self.where}: no table')
        opening = found.end() - 1
        end = closing(self.text, opening)
        self.take(found.start(), closing(self.text, self.text.index('(', found.start())) + 1)
        return self.text[opening + 1:end]

    def residue(self):
        left = re.sub(r'#(pagebreak|colbreak)\([^)]*\)|#import [^\n]*|^// ART:[^\n]*', '', self.left, flags=re.M)
        return re.sub(r'\s+', ' ', left).strip()


def read_ability(value, refs):
    call = re.match(r'#ability\(', value)
    if not call or closing(value, call.end() - 1) != len(value) - 1:
        raise ParseError('expected #ability(...): ' + value[:60])
    fields = [(n, v) for n, v in arguments(value[call.end():-1])]
    if [n for n, _ in fields] != FIELDS:
        raise ParseError(f'fields are {[n for n, _ in fields]}, expected {FIELDS}')
    result = {n: to_html(v, refs) for n, v in fields}
    empty = [n for n in FIELDS if not result[n]]
    if empty:
        raise ParseError('empty fields: ' + ', '.join(empty))
    return result


def read_abilities(table, kind, owner, where, report):
    cells, comments, abilities = [], [], []
    for name, value in arguments(table):
        if name == '//':
            comments.append(value)
        elif not name and not value.startswith('table.'):
            cells.append(value)
            if len(cells) < 3:
                continue
            tier, title, body = cells
            cells = []
            bold = re.fullmatch(r'#strong\[(.*)\];?', title.strip(), re.S)
            if not bold:
                raise ParseError(f'{where}: ability name isn\'t bold: {title[:60]}')
            name = plain(bold[1])
            if SOFT_HYPHEN in title:
                report.notes.append(f'{where}: soft hyphens removed from "{name}"')
            major = name.startswith('★ ')
            name = name[2:] if major else name
            refs = []
            try:
                fields = read_ability(body.strip(), refs)
            except ParseError as error:
                raise ParseError(f'{where}, {name}: {error}') from None
            report.refs += [(f'{where}, {name}', ref) for ref in refs]
            modules = named_modules(body)
            if modules:
                report.notes.append(f'{where}, {name}: names Module {", ".join(modules)}')
            abilities.append({'id': f'{owner}-{slug(name)}', 'name': name, 'tier': tier.strip(), 'major': major,
                              'capstone': tier.strip() == '◆', **fields, 'modules': modules, 'gmNotes': comments})
            comments = []
    if cells or comments:
        raise ParseError(f'{where}: text left over at the end of the ability table')
    tiers = [a['tier'] for a in abilities]
    if tiers != TIERS[kind]:
        report.problems.append(f'{where}: ability tiers are {tiers}, expected {TIERS[kind]}')
    return abilities


def read_tags(section):
    tags = []
    while True:
        name = section.content(r'#emph\[')
        if name is None:
            return tags
        body = section.content(r'#pad\(left: \d+pt\)\[')
        halves = re.fullmatch(r'Power: (.*?)\s*\\\s+Compel: (.*)', (body or '').strip(), re.S)
        if not halves:
            raise ParseError(f'{section.where}: tag "{name}" has no Power and Compel lines')
        tags.append({'name': plain(name), 'power': to_html(halves[1], []), 'compel': to_html(halves[2], [])})


def split_headings(text, level):
    """Split text at headings of one level into (heading or None, body) pairs."""
    parts = re.split(r'^%s (.+)$' % ('=' * level), text, flags=re.M)
    return [(None, parts[0])] + list(zip(parts[1::2], parts[2::2]))


def finish(section, report):
    if section.residue():
        report.problems.append(f'{section.where}: not recognised: {section.residue()[:200]}')


def read_playbook(path, report):
    parts = split_headings(path.read_text(encoding='utf-8'), 3)
    top = Section(parts[0][1], path.name)
    title = top.match(r'^== \d+\. (.+?) <([\w-]+)>$')
    if not title:
        raise ParseError(f'{path.name}: no playbook heading')
    book = {'id': title[2], 'name': title[1], 'source': path.name}
    where = top.where = title[1]
    top.match(r'#playbook-art-side\([^\n]*\)\[$')
    book['description'] = to_html(top.content(r'#quote\(block: true\)\['), [])

    cells = [v for n, v in arguments(top.table()) if not n]
    for label, value in zip(cells[::2], cells[1::2]):
        key = HEADER.get(re.sub(r'^#strong\[(.*)\];?$', r'\1', label.strip()))
        if not key:
            raise ParseError(f'{where}: unknown header row {label}')
        book[key] = plain(value)
    if set(HEADER.values()) - set(book) or len(cells) != 2 * len(HEADER):
        raise ParseError(f'{where}: header table has missing or extra rows')
    pools = re.fullmatch(r'(\d+) / (\d+) / (\d+) / (\d+)', book['pools'])
    if not pools:
        raise ParseError(f'{where}: base pools are "{book["pools"]}"')
    book['pools'] = dict(zip(['soma', 'metis', 'psyche', 'pneuma'], map(int, pools.groups())))
    try:
        book['edgeOptions'] = edge_options(book['edge'])
    except (AttributeError, KeyError):
        raise ParseError(f'{where}: Edge is "{book["edge"]}"') from None
    book['suggestedSkillRatings'] = {}
    for group in book['suggestedSkills'].split(' · '):
        rating, names = re.fullmatch(r'\+(\d) (.+)', group).groups()
        book['suggestedSkillRatings'].update({name: int(rating) for name in names.split(', ')})

    if not top.match(r'#strong\[Playbook tags \(choose 2 of 6\):\]'):
        raise ParseError(f'{where}: no "choose 2 of 6" line')
    book['tagIntro'] = to_html(top.match(r'^The six options .*?$')[0], [])
    top.match(r'^\]$')  # Closes the art block.
    book['tags'] = read_tags(top)
    if len(book['tags']) != 6:
        report.problems.append(f'{where}: {len(book["tags"])} tags, expected 6')
    finish(top, report)

    book['sharedRules'], book['coreFeature'] = [], None
    for heading, body in parts[1:]:
        heading = re.fullmatch(r'[\d.]+ (.+?) <[\w-]+>', heading)[1]
        if heading == 'Special Abilities':
            for name, text in split_headings(body, 4):
                part, refs = Section(text, where), []
                part.match(r'^#art-fill\([^\n]*$')
                if '#figure(' in text:
                    book['abilities'] = read_abilities(part.table(), 'playbook', book['id'], where, report)
                if name:
                    book['sharedRules'].append({'name': name, 'text': f'<p>{to_html(part.left, refs)}</p>'})
                    report.refs += [(f'{where}, {name}', ref) for ref in refs]
                else:
                    finish(part, report)
        elif heading.startswith('Core Feature'):
            book['coreFeature'] = read_core_feature(heading, body, where, report)
        else:
            report.skipped.append(f'{where}: {heading}')
            for comment in re.findall(r'// (PLAYTEST:.*)', body):
                report.skipped.append(f'{where}: {heading}: {comment}')
    return book


def read_core_feature(heading, body, where, report):
    part, refs = Section(body, f'{where}, {heading}'), []
    call = re.search(r'#ability\(', body)
    fields = read_ability(part.take(call.start(), closing(body, call.end() - 1) + 1), refs)
    rows = [a for a in arguments(part.table()) if not a[0]]
    cells = [to_html(v, refs) for _, v in rows if not v.startswith('table.')]
    columns = [to_html(v, refs) for _, v in arguments(rows[0][1][len('table.header('):-1])]
    if len(columns) != 3 or len(cells) % 3:
        raise ParseError(f'{part.where}: scope table isn\'t three columns')
    before, after = part.left[:call.start()], part.left[call.start():]
    feature = {'name': to_html(heading, []), 'intro': to_html(before, refs), **fields,
               'columns': columns, 'rows': [cells[i:i + 3] for i in range(0, len(cells), 3)],
               'conflictRule': to_html(after, refs)}
    report.refs += [(part.where, ref) for ref in refs]
    return feature


def read_focuses(path, report):
    parts = split_headings(path.read_text(encoding='utf-8'), 3)
    top = Section(parts[0][1], path.name)
    title = top.match(r'^== \d+\. (.+?)(?: ◈)? <([\w-]+)>$')
    top.match(r'#focus-art-side\([^\n]*\[$')
    finish(top, report)
    category = title[1].replace(' Focuses', '')
    focuses = []
    for heading, body in parts[1:]:
        number, name, weird = re.fullmatch(r'(\d+)\. (.+?)( ◈)?', heading.strip()).groups()
        part = Section(body, f'Focus {number} {name}')
        part.match(r'#focus-art-side\([^\n]*\[$')  # The next Focus's art sits before its heading.
        ident = 'foc-' + slug(name)
        focus = {'id': ident, 'number': int(number), 'name': name, 'category': category, 'weird': bool(weird),
                 'source': path.name, 'description': to_html(part.content(r'#quote\(block: true\)\['), [])}
        link = part.match(r'^- #strong\[PC link:\] (.+?)$')
        if not link or not part.match(r'^- #strong\[Tags:\]'):
            raise ParseError(f'{part.where}: no PC link or Tags line')
        focus['pcLink'] = to_html(link[1], [])
        focus['abilities'] = read_abilities(part.table(), 'focus', ident, part.where, report)
        while part.match(r'#h\(20pt\)'):
            pass
        focus['tags'] = read_tags(part)
        if len(focus['tags']) != 2:
            report.problems.append(f'{part.where}: {len(focus["tags"])} tags, expected 2')
        part.match(r'^\]$')
        note = part.residue()
        focus['note'], focus['requiresModule'] = '', None
        if note.startswith(('Requires Module ', 'Define the ')):
            refs = []
            focus['note'] = to_html(note, refs)
            required = re.match(r'Requires Module ([A-Z])\b', note)
            focus['requiresModule'] = required[1] if required else None
            report.refs += [(part.where, ref) for ref in refs]
            report.notes.append(f'{part.where}: extra line kept as a note: {note}')
        else:
            finish(part, report)
        focuses.append(focus)
    return focuses


def read_descriptors(path, report):
    """Read each Descriptor. The table and rules before the first one aren't needed."""
    descriptors = []
    for heading, body in split_headings(path.read_text(encoding='utf-8'), 3)[1:]:
        number, name = re.fullmatch(r'(\d+)\. (.+)', heading.strip()).groups()
        part = Section(body, f'Descriptor {number} {name}')
        item = {'id': 'desc-' + slug(name), 'number': int(number), 'name': name, 'source': path.name,
                'description': to_html(part.content(r'#quote\(block: true\)\['), [])}
        for label, key in DESCRIPTOR.items():
            line = part.match(r'^- #strong\[%s:\] (.+?)$' % label)
            if not line:
                raise ParseError(f'{part.where}: no {label} line')
            item[key] = to_html(line[1], [])
        bonus = re.fullmatch(r'\+2 (\w+)', item['pool'])
        if not bonus or bonus[1] not in POOLS:
            raise ParseError(f'{part.where}: Pool is "{item["pool"]}"')
        item['pool'] = POOLS[bonus[1]]
        if not part.match(r'^- #strong\[Tags:\]'):
            raise ParseError(f'{part.where}: no Tags line')
        item['tags'] = read_tags(part)
        if len(item['tags']) != 2:
            report.problems.append(f'{part.where}: {len(item["tags"])} tags, expected 2')
        part.match(r'^#block\(breakable: false, width: 100%\)\[$')  # Opens the next Descriptor.
        while part.match(r'^\]$'):
            pass
        finish(part, report)
        descriptors.append(item)
    return descriptors


def words(text, where, report):
    """Convert content that must hold no emphasis to plain text, keeping {{ref:label}} tokens."""
    refs = []
    value = html.unescape(to_html(text, refs))
    if re.search(r'</?(strong|em|p|br)>', value):
        raise ParseError(f'{where}: expected plain text: {text[:60]}')
    report.refs += [(where, ref) for ref in refs]
    return value


def table_rows(text, heading):
    """Return the rows of the first table whose header starts with heading."""
    start = text.index('[' + heading + ']')
    opening = text.rindex('#figure(table(', 0, start) + len('#figure(table')
    cells = [v for n, v in arguments(text[opening + 1:closing(text, opening)]) if not n]
    columns = len([a for a in arguments(cells[0][len('table.header('):-1])])
    if (len(cells) - 1) % columns:
        raise ParseError(f'{heading} table: a row is missing a cell')
    return [cells[i:i + columns] for i in range(1, len(cells), columns)]


def signed(text):
    """Read a rating such as "+4" or "−1". A dash means there isn't one."""
    if text == '—':
        return None
    if not re.fullmatch(r'[+−]\d+', text):
        raise ParseError(f'"{text}" isn\'t a rating')
    return int(text.replace('−', '-'))


def read_adversary_rules(path, report):
    """Read the Rank and Role tables, and every Special's Effect from the Kind menus."""
    text = path.read_text(encoding='utf-8')
    ranks, roles, menus = {}, {}, {}
    for name, threat, values, ratings, shrugs, weaknesses, specials in table_rows(text, 'Rank'):
        key = RANKS.get(name.split(' (')[0])
        if not key:
            raise ParseError(f'unknown Rank {name}')
        best, fair, weak = map(signed, ratings.split(' / '))
        ranks[key] = {'threat': int(threat), 'values': [int(v) for v in values.split(' / ')], 'best': best, 'fair': fair, 'weak': weak,
                      'shrugs': 0 if shrugs == 'Bodies' else int(shrugs), 'weaknesses': int(weaknesses), 'specials': int(specials.split()[0])}
    for name, best, trait in table_rows(text, 'Role'):
        bold = re.match(r'#strong\[(.+?)\.\]\s*', trait)
        refs = []
        roles[slug(name)] = {'name': name, 'best': [b.lower() for b in best.split(' or ')], 'trait': bold[1], 'text': to_html(trait[bold.end():], refs)}
        report.refs += [(f'Role {name}', ref) for ref in refs]
    for kind, body in re.findall(r'^=== (Human|Beast|Guardian)$(.*?)(?=^===? )', text, re.S | re.M):
        menus[kind] = {name: effect for name, _, effect in table_rows(body, 'Special')}
    return {'ranks': ranks, 'roles': roles}, menus


def read_specials(text, menu, where, report):
    """Read "Name (2), Name (1 per copy; a note): text." into a list. A Special without text gets its Kind menu's Effect."""
    specials, i = [], 0
    while i < len(text):
        found = re.match(r"([A-Z][\w' -]+?) \((\d+)", text[i:])
        if not found:
            raise ParseError(f'{where}: Special not recognised: {text[i:i + 60]}')
        end = closing(text, i + found.end() - len(found[2]) - 1)
        note, i = text[i + found.end():end].strip(), end + 1
        body = ''
        if text.startswith(': ', i):
            body, i = text[i + 2:], len(text)
        elif text[i:] not in ('', '.') and not text.startswith(', ', i):
            raise ParseError(f'{where}: Special not recognised: {text[i:i + 60]}')
        else:
            i += 2
            effect = menu.get(found[1])
            if not effect:
                raise ParseError(f'{where}: {found[1]} isn\'t in the Kind menu')
            body = re.sub(r'#emph\[([^\]]*)\];?', r'\1', effect)
        specials.append({'name': found[1], 'cost': int(found[2]), 'costNote': words(note, where, report), 'text': words(body, where, report)})
    return specials


def read_adversaries(path, menus, report):
    """Read each card in the Templates section."""
    text = path.read_text(encoding='utf-8')
    text = text[re.search(r'^== \d+\. Templates', text, re.M).start():]
    cards = []
    for call in re.finditer(r'#statblock\("([^"]+)", "([^"]+)", "(\d+)"\)\[', text):
        end = closing(text, call.end() - 1)
        name = re.sub(r'(?<!^)\b(In|The|Of|And)\b', lambda m: m[1].lower(), call[1].title())
        where = f'Adversary {name}'
        kind, rank, role, *boss = call[2].split(' · ')
        bodies = re.search(r' \((\d+) Bodies\)$', rank)
        rank = rank[:bodies.start()] if bodies else rank
        if rank not in RANKS or kind not in menus or boss not in ([], ['Boss']):
            raise ParseError(f'{where}: "{call[2]}" not recognised')
        lines = [line.strip() for line in re.split(r'\\\s*\n', text[call.end():end])]
        fields = {}
        for line in lines[:2]:
            for part in line.split(' · '):
                found = re.fullmatch(r'(Strong in:|Poor in:|Bodies|Shrugs|Armour|Attack|Defend|Feint|Maneuver|Other) (.+)', part)
                if not found:
                    raise ParseError(f'{where}: not recognised: {part}')
                fields[found[1].strip(':')] = plain(found[2])
        for line in lines[2:]:
            for part in re.split(r'(?<=\S) · (?=Weakness:)|(?<=\.) (?=Role:)', line):
                label, value = part.split(': ', 1)
                fields[label] = value.strip()
        expected = {'Strong in', 'Poor in', 'Bodies' if bodies else 'Shrugs', 'Armour', 'Attack', 'Defend', 'Feint', 'Maneuver', 'Other', 'Harm',
                    'Power', 'Weakness', 'Kind', 'Role', 'Group trait' if rank == 'Minion group' else 'Specials', 'Tell', 'Wants'}
        if set(fields) != expected:
            raise ParseError(f'{where}: missing or extra lines: {sorted(set(fields) ^ expected)}')
        conflicts = {key: [re.fullmatch(r'(.+) (\d+)', c).groups() for c in fields[f'{key} in'].split(', ')] for key in ('Strong', 'Poor')}
        armour, other = (re.fullmatch(r'(\S+)(?: \((.+)\))?', fields[key]) for key in ('Armour', 'Other'))
        sentence = lambda key: words(fields[key], where, report).removesuffix('.')
        cards.append({
            'id': 'adv-' + slug(name), 'name': name, 'source': path.name, 'kind': kind, 'rank': RANKS[rank], 'role': slug(role), 'boss': bool(boss),
            'threat': int(call[3]), 'strong': [[c, int(v)] for c, v in conflicts['Strong']], 'poor': [[c, int(v)] for c, v in conflicts['Poor']],
            'shrugs': int(fields.get('Shrugs', 0)), 'bodies': int(fields.get('Bodies', 0)), 'armour': int(armour[1]), 'armourNote': armour[2] or '',
            'ratings': {key: signed(other[1] if key == 'other' else fields[key.capitalize()]) for key in RATINGS}, 'otherNote': other[2] or '',
            'harm': words(fields['Harm'], where, report), 'powerTags': words(fields['Power'], where, report).split(', '),
            'weaknessTags': words(fields['Weakness'], where, report).split(', '), 'kindTraits': sentence('Kind'), 'roleTrait': sentence('Role'),
            'specials': read_specials(fields.get('Specials') or fields['Group trait'], menus[kind], where, report),
            'tell': words(fields['Tell'], where, report), 'wants': words(fields['Wants'], where, report), 'gmNotes': []})
        after = re.match(r'\s*((?://[^\n]*\n)+)', text[end + 1:])
        if after and 'PLAYTEST:' in after[1]:
            cards[-1]['gmNotes'] = [' '.join(line.strip('/ ') for line in after[1].splitlines())]
        if bodies and int(bodies[1]) != cards[-1]['bodies']:
            report.problems.append(f'{where}: Bodies don\'t match')
    if len(cards) != text.count('#statblock('):
        report.problems.append('an adversary card wasn\'t read')
    return cards


def heading_numbers(source):
    """Map each heading label in the book to its section number."""
    labels = {}
    for path in sorted(source.glob('*.typ')):
        for line in re.findall(r'^=+ .*<[\w-]+>\s*$', path.read_text(encoding='utf-8'), re.M):
            number, label = re.fullmatch(r'=+ ([\w.]*?)\.? .*<([\w-]+)>\s*', line).groups()
            labels[label] = number
    return labels


def references(labels, report):
    """Say what each reference prints, and where it is in the web edition."""
    found = {}
    for ref in sorted({ref for _, ref in report.refs if ref in labels}):
        chapter = WEB_CHAPTERS.get(ref.split('-')[0])
        if chapter:
            found[ref] = {'section': labels[ref], 'url': f'{WEB}{chapter}/#{ref}'}
        else:
            report.problems.append(f'no web chapter for @{ref}')
    return found


def write_report(descriptors, playbooks, focuses, adversaries, labels, report):
    lines = ['Extraction report', '', f'Descriptors: {len(descriptors)}', f'  tags: {sum(len(d["tags"]) for d in descriptors)}']
    for kind, items in (('Playbooks', playbooks), ('Focuses', focuses)):
        abilities = [a for item in items for a in item['abilities']]
        lines += [f'{kind}: {len(items)}', f'  abilities: {len(abilities)}',
                  f'  major (★): {sum(a["major"] for a in abilities)}',
                  f'  capstone (◆): {sum(a["capstone"] for a in abilities)}',
                  f'  tags: {sum(len(item["tags"]) for item in items)}',
                  f'  GM notes: {sum(len(a["gmNotes"]) for a in abilities)}']
    lines += [f'Adversaries: {len(adversaries)}', f'  Specials: {sum(len(a["specials"]) for a in adversaries)}',
              f'  GM notes: {sum(len(a["gmNotes"]) for a in adversaries)}']
    lines += ['', 'Focuses left out of the core pack:'] + [
        f'- {f["number"]} {f["name"]}: ships with Module {f["requiresModule"]}' for f in focuses if f['requiresModule']]
    used = sorted({ref for _, ref in report.refs})
    sections = [('Problems', report.problems), ('Notes for review', report.notes),
                ('Not extracted', report.skipped),
                ('References', [f'{ref} = §{labels.get(ref, "?")}: ' +
                                '; '.join(dict.fromkeys(w for w, r in report.refs if r == ref)) for ref in used])]
    for title, entries in sections:
        lines += ['', f'{title}: {len(entries)}'] + [f'- {entry}' for entry in entries]
    return '\n'.join(lines) + '\n'


def extract(source):
    """Return the files to write, by name, then the report and whether it found a problem."""
    report = Report()
    descriptors, playbooks, focuses = [], [], []
    for names, read, found in ((['4-descriptors'], lambda p: read_descriptors(p, report), descriptors),
                               (PLAYBOOKS, lambda p: [read_playbook(p, report)], playbooks),
                               ([f + '-focuses' for f in FOCUSES], lambda p: read_focuses(p, report), focuses)):
        for name in names:
            try:
                found += read(source / f'chapter-{name}.typ')
            except ParseError as error:
                report.problems.append(f'chapter-{name}.typ: {error}')
    adversaries, rules = [], {}
    try:
        rules, menus = read_adversary_rules(source / 'chapter-adversaries.typ', report)
        adversaries = read_adversaries(source / 'chapter-adversaries-part-3.typ', menus, report)
    except (ParseError, ValueError, AttributeError) as error:
        report.problems.append(f'adversaries: {error}')
    for kind, items in (('Descriptors', descriptors), ('Focuses', focuses)):
        if [item['number'] for item in items] != list(range(1, 25)):
            report.problems.append(f'{kind} aren\'t numbered 1 to 24 in order')
    ids = [x['id'] for item in descriptors + playbooks + focuses + adversaries for x in [item, *item.get('abilities', [])]]
    report.problems += [f'duplicate id: {i}' for i in sorted({i for i in ids if ids.count(i) > 1})]
    labels = heading_numbers(source)
    report.problems += [f'{where}: broken reference @{ref}' for where, ref in report.refs if ref not in labels]
    files = {'descriptors': descriptors, 'playbooks': playbooks, 'focuses': [], 'adversaries': adversaries, 'adversary-rules': rules,
             'references': references(labels, report)}
    for focus in focuses:
        module = focus['requiresModule']
        files.setdefault(f'focuses-module-{module.lower()}' if module else 'focuses', []).append(focus)
    return files, write_report(descriptors, playbooks, focuses, adversaries, labels, report), bool(report.problems)


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--source', type=Path, default=ROOT / 'docs/2d12System')
    parser.add_argument('--out', type=Path, default=ROOT / 'foundry/syntyche-2d12/src/packs')
    args = parser.parse_args()
    files, report, failed = extract(args.source)
    args.out.mkdir(parents=True, exist_ok=True)
    for name, data in files.items():
        text = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
        (args.out / f'{name}.json').write_text(text, encoding='utf-8')
    (args.out / 'report.txt').write_text(report, encoding='utf-8')
    print(report, end='')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
