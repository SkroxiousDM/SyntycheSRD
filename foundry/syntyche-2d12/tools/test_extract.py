"""Tests for extract.py. Run: python3 -m unittest discover -s foundry/syntyche-2d12/tools"""
import shutil
import tempfile
import unittest
from pathlib import Path

import extract as ex

SOURCE = ex.ROOT / 'docs/2d12System'


class Markup(unittest.TestCase):
    def html(self, text):
        return ex.to_html(text, [])

    def test_semicolon_after_a_call_is_not_printed(self):
        self.assertEqual(self.html('#emph[conduit];; +1'), '<em>conduit</em>; +1')

    def test_true_minus_and_diacritics_survive(self):
        self.assertEqual(self.html('#emph[exhausted −2] Sōma'), '<em>exhausted −2</em> Sōma')

    def test_escapes_dashes_and_html(self):
        self.assertEqual(self.html(r'\[PC\] 1--2 --- a & b'), '[PC] 1–2 — a &amp; b')

    def test_references_keep_their_supplement(self):
        self.assertEqual(self.html('@a-b[§]--@c[] (@d).'), '{{ref:a-b|§}}–{{ref:c|}} ({{ref:d}}).')

    def test_unknown_markup_is_refused(self):
        with self.assertRaises(ex.ParseError):
            self.html('#text(red)[x]')


class Rules(unittest.TestCase):
    def test_every_module_named_is_listed(self):
        self.assertEqual(ex.named_modules('With Module C or E, and later Module B.'), ['B', 'C', 'E'])
        self.assertEqual(ex.named_modules('Modules A, B and D; see Module C.6. A module can help.'), ['A', 'B', 'C', 'D'])

    def edges(self, text):
        return [[o['note'], *o['edge'].values()] for o in ex.edge_options(text)]

    def test_edge_choices_follow_the_rule(self):
        self.assertEqual(self.edges('Sōma 2, plus 1 in Mētis or Pneuma'), [['', 2, 1, 0, 0], ['', 2, 0, 0, 1]])
        self.assertEqual(self.edges('Sōma 1, Mētis 1, plus 1 in any pool'),
                         [['', 2, 1, 0, 0], ['', 1, 2, 0, 0], ['', 1, 1, 1, 0], ['', 1, 1, 0, 1]])
        adept = self.edges('Pneuma 2 (Arcana Adepts) or Psychē 2 (Tech Adepts), plus 1 in any other pool')
        self.assertEqual(len(adept), 6)
        self.assertIn(['Tech Adepts', 0, 0, 2, 1], adept)


class Book(unittest.TestCase):
    def test_full_source_has_no_problems(self):
        files, report, failed = ex.extract(SOURCE)
        self.assertFalse(failed, report)
        descriptors, playbooks = files['descriptors'], files['playbooks']
        focuses = files['focuses'] + files['focuses-module-b']
        self.assertEqual(len(descriptors), 24)
        self.assertEqual([[d['pool'] for d in descriptors].count(pool) for pool in ex.POOLS.values()], [6] * 4)
        self.assertEqual(len(files['focuses']), 23)
        self.assertEqual([len(p['abilities']) for p in playbooks], [9] * 6)
        self.assertEqual([len(f['abilities']) for f in focuses], [5] * 24)
        self.assertEqual(len(files['adversaries']), 8)
        self.assertEqual([len(a['specials']) for a in files['adversaries']], [1, 1, 1, 2, 1, 2, 2, 3])
        self.assertEqual([(f['number'], f['requiresModule']) for f in focuses if f['requiresModule']], [(19, 'B')])

    def changed(self, name, old, new):
        with tempfile.TemporaryDirectory() as folder:
            for path in SOURCE.glob('*.typ'):
                shutil.copy(path, folder)
            path = Path(folder) / name
            text = path.read_text(encoding='utf-8')
            self.assertIn(old, text)
            path.write_text(text.replace(old, new, 1), encoding='utf-8')
            return ex.extract(Path(folder))[1:]

    def test_descriptors_match_the_quick_reference_table(self):
        text = (SOURCE / 'chapter-4-descriptors.typ').read_text(encoding='utf-8')
        rows = ex.re.findall(r'^    \[(\d+)\], \[(.+?)\], \[(\w+)\], \[#emph\[(.+?)\];\], \[#emph\[(.+?)\];\],$', text, ex.re.M)
        found = [(str(d['number']), d['name'], d['pool'], *(t['name'] for t in d['tags'])) for d in ex.extract(SOURCE)[0]['descriptors']]
        self.assertEqual(found, [(n, name, ex.POOLS[pool], *tags) for n, name, pool, *tags in rows])

    def test_saved_files_are_up_to_date(self):
        for name, data in ex.extract(SOURCE)[0].items():
            saved = (ex.ROOT / f'foundry/syntyche-2d12/src/packs/{name}.json').read_text(encoding='utf-8')
            self.assertEqual(ex.json.loads(saved), data, name)

    def test_damage_to_the_source_is_reported(self):
        for name, old, new in (
                ('chapter-4-descriptors.typ', '- #strong[Hook:] What did you', '- #strong[Hooks:] What did you'),
                ('chapter-4-descriptors.typ', '#emph[Let Me Carry That]\n', 'A stray rule.\n\n#emph[Let Me Carry That]\n'),
                ('chapter-5.3-bellator.typ', 'plus 1 in Mētis or Pneuma', 'plus 1 in Mind'),
                ('chapter-5.3-bellator.typ', 'limit: [Once per roll.', 'limits: [Once per roll.'),
                ('chapter-5.3-bellator.typ', '    [2], [#strong[Bodyguard]', '    [2a], [#strong[Bodyguard]'),
                ('chapter-5.3-bellator.typ', '@pb-ability-notation', '@pb-missing'),
                ('chapter-5.4-furcifer.typ', '=== 4.1', 'A stray rule.\n\n=== 4.1'),
                ('chapter-adversaries-part-3.typ', 'Tell: the circling', 'Tells: the circling'),
                ('chapter-adversaries-part-3.typ', 'Dirty Trick (1)', 'Dirty Tricks (1)'),
                ('chapter-adversaries.typ', '[Brute], [Attack]', '[Brute]'),
                ('chapter-6.3-combat-focuses.typ', '- #strong[Tags:]', 'A stray rule.\n\n- #strong[Tags:]')):
            with self.subTest(new=new):
                report, failed = self.changed(name, old, new)
                self.assertTrue(failed, report)


if __name__ == '__main__':
    unittest.main()
