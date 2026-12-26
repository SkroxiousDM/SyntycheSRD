import unittest
from build_html import bold_glossary_terms, chapter_group, contents_list, redirect_page, render_dice, chapter_plan, chapter_toc, closing_art, curl_apostrophes, fix_enum_starts, fix_glossary_entries, chapter_labels, heading_numbers, headings, link_refs, resolve_refs, slug, split_title


class BuildHtmlTests(unittest.TestCase):
    def test_enum_start_becomes_explicit_number(self):
        source = '#block[\n#set enum(numbering: "1.", start: 4)\n+ First\n+ Second\n]\n'
        self.assertEqual(fix_enum_starts(source), '#block[\n4. First\n+ Second\n]\n')

    def test_other_enum_rules_are_left_alone(self):
        source = '  #set enum(numbering: n => [#n.])\n+ First\n'
        self.assertEqual(fix_enum_starts(source), source)

    def test_glossary_entries_get_blank_lines(self):
        source = '== A\n#glossary-entry("Ad.", [x])\n#glossary-entry("Ae.", [y])\n\n== B\n#glossary-entry("Ba.", [z])\n'
        self.assertEqual(fix_glossary_entries(source),
                         '== A\n\n#glossary-entry("Ad.", [x])\n\n#glossary-entry("Ae.", [y])\n\n== B\n\n#glossary-entry("Ba.", [z])\n')

    def test_glossary_blank_lines_are_not_doubled(self):
        source = '#glossary-entry("Ad.", [x])\n\n#glossary-entry("Ae.", [y])\n'
        self.assertEqual(fix_glossary_entries(source), source)

    def test_glossary_terms_are_wrapped_in_strong(self):
        source = '#glossary-entry("Advance (Effect).", [Spend 1 Power. See also "Create".])\n'
        self.assertEqual(bold_glossary_terms(source),
                         '#glossary-entry(strong("Advance (Effect)."), [Spend 1 Power. See also "Create".])\n')

    def test_glossary_term_wrapping_is_not_repeated(self):
        source = '#glossary-entry(strong("Clock."), [See Progress clock.])\n'
        self.assertEqual(bold_glossary_terms(source), source)

    def test_apostrophes_after_words_and_labels_are_curled(self):
        self.assertEqual(curl_apostrophes("The Players' Turn isn't @adv-bolt's or @adv-bolt[§]'s."),
                         'The Players’ Turn isn’t @adv-bolt’s or @adv-bolt[§]’s.')

    def test_escaped_and_opening_quotes_are_left_alone(self):
        source = "The GM\\'s Turn; Shove 'Em Off"
        self.assertEqual(curl_apostrophes(source), source)

    def test_chapter_plan_attaches_art_to_previous_include(self):
        root = '#include "a.typ"\n// note\n#art-fill[Lantern.]\n#include "b.typ"\n'
        self.assertEqual(chapter_plan(root), [('a.typ', ['#art-fill[Lantern.]']), ('b.typ', [])])

    def test_chapter_plan_reads_art_with_a_file(self):
        art = '#art-fill(min: 4cm, file: "30-x.jpg")[Campfire.]'
        root = '#include "a.typ"\n' + art + '\n#include "b.typ"\n'
        self.assertEqual(chapter_plan(root), [('a.typ', [art]), ('b.typ', [])])

    def test_closing_art_follows_pdf_only_parts(self):
        art = '#art-fill(file: "32-x.jpg")[Dice.]'
        root = '#include "a.typ"\n#include "authors-note.typ"\n' + art + '\n'
        self.assertEqual(chapter_plan(root), [('a.typ', [])])
        self.assertEqual(closing_art(root), [art])

    def test_split_title_reads_unnumbered_marker(self):
        title, numbered, rest = split_title('<h1 id="x">WEBUNNUMBERED Quick\nReference</h1>\n<p>Body</p>', 'q.typ')
        self.assertEqual((title, numbered, rest), ('Quick Reference', False, '<p>Body</p>'))

    def test_heading_numbers_read_typed_number(self):
        source = '== 8. Templates <adv-templates>\n=== 10.2 Setup <core-setup>\n=== Unlabelled\n'
        self.assertEqual(heading_numbers(source), {'adv-templates': '8', 'core-setup': '10.2'})

    def test_link_refs_writes_section_numbers(self):
        numbers = {'core-setup': '10.2', 'core-superiority': '10.3', 'adv-bolt': '7.12'}
        source = 'See @adv-bolt; Core Rules @core-setup[§§]--@core-superiority[]. Mail a@b.c\n// @nope stays\n'
        self.assertEqual(link_refs(source, numbers),
                         'See #link("WEBREF:adv-bolt")[§7.12]; Core Rules #link("WEBREF:core-setup")[§§10.2]--'
                         '#link("WEBREF:core-superiority")[10.3]. Mail a@b.c\n// @nope stays\n')

    def test_link_refs_ends_expression_before_bracket(self):
        self.assertEqual(link_refs('@core-setup(x) @core-setup', {'core-setup': '10.2'}),
                         '#link("WEBREF:core-setup")[§10.2];(x) #link("WEBREF:core-setup")[§10.2]')

    def test_link_refs_rejects_unknown_label(self):
        with self.assertRaises(SystemExit):
            link_refs('See @nope.', {})

    def test_resolve_refs_points_across_chapters(self):
        body = '<a href="WEBREF:adv-bolt">§7.12</a> <a\nhref="WEBREF:core-setup">§10.2</a>'
        homes = {'adv-bolt': 'adversaries', 'core-setup': 'core-rules'}
        self.assertEqual(resolve_refs(body, homes, 'adversaries'),
                         '<a href="#adv-bolt">§7.12</a> <a\nhref="../core-rules/#core-setup">§10.2</a>')

    def test_link_refs_reads_chapter_labels(self):
        chapters = {'chapter-focuses': 'VII'}
        self.assertEqual(link_refs('Focus (@chapter-focuses[Chapter]) @chapter-focuses', {}, chapters),
                         'Focus (#link("WEBREF:chapter-focuses")[Chapter VII]) #link("WEBREF:chapter-focuses")[Chapter VII]')

    def test_resolve_refs_points_to_chapter_page(self):
        body = '<a href="WEBREF:chapter-focuses">Chapter VII</a>'
        self.assertEqual(resolve_refs(body, {}, 'core-rules', {'chapter-focuses': 'generic-focuses'}),
                         '<a href="../generic-focuses/">Chapter VII</a>')

    def test_chapter_group_reads_the_chapter_call(self):
        self.assertEqual(chapter_group('#chapter("A", [b], group: "References")\n'), 'References')
        self.assertIsNone(chapter_group('#chapter("A", [b])\ngroup: "x"\n'))

    def test_contents_list_nests_grouped_chapters(self):
        def chapter(slug, group):
            return {'slug': slug, 'title': slug, 'label': 'Chapter', 'sections': [], 'group': group}
        page = contents_list([chapter('a', None), chapter('b', 'Options'), chapter('c', 'Options'), chapter('d', None)])
        self.assertEqual(page.count('class="rb-group"'), 1)
        self.assertLess(page.index('Options'), page.index('href="b/"'))
        self.assertLess(page.index('href="c/"'), page.index('</ol>\n</li>'))
        self.assertLess(page.index('</ol>\n</li>'), page.index('href="d/"'))

    def test_render_dice_uses_pentagon_faces(self):
        page = render_dice('<td>WEBDIE:comp:4:Complication;</td>')
        self.assertIn('class="rb-die rb-die-comp"', page)
        self.assertIn('aria-hidden="true">4_ON_D12<', page)
        self.assertNotIn('WEBDIE', page)

    def test_small_die_keeps_its_label_for_screen_readers(self):
        page = render_dice('<td>WEBDIE:comp-small:4:Complication;</td>')
        self.assertIn('class="rb-die rb-die-comp rb-die-small"', page)
        self.assertIn('<span class="rb-die-label">Complication <span class="rb-die-value">4</span></span>', page)
        self.assertNotIn('WEBDIE', page)

    def test_redirect_page_keeps_the_anchor(self):
        page = redirect_page('adversaries', 'running-syntyche')
        self.assertIn('permalink: "/rules/core/adversaries/"', page)
        self.assertIn('location.replace("../running-syntyche/" + location.hash)', page)

    def test_chapter_plan_skips_pdf_only_parts(self):
        root = '#include "a.typ"\n#include "authors-note.typ"\n#include "chapter-9-appendix-c-printable-game-aids.typ"\n'
        self.assertEqual(chapter_plan(root), [('a.typ', [])])

    def test_contents_list_escapes_ampersand_once(self):
        sections = headings('<h2 id="grind">The <em>Grind</em> &amp;\nTravel</h2>')
        self.assertEqual(sections, [('grind', 'The Grind & Travel')])
        self.assertIn('<a href="#grind">The Grind &amp; Travel</a>', chapter_toc(sections))

    def test_slug(self):
        self.assertEqual(slug('Boons & Artifacts'), 'boons-artifacts')


if __name__ == '__main__':
    unittest.main()
