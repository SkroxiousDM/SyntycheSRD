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


class Book(unittest.TestCase):
    def test_full_source_has_no_problems(self):
        playbooks, focuses, report, failed = ex.extract(SOURCE)
        self.assertFalse(failed, report)
        self.assertEqual([len(p['abilities']) for p in playbooks], [9] * 6)
        self.assertEqual([len(f['abilities']) for f in focuses], [5] * 24)
        self.assertEqual([(f['number'], f['requiresModule']) for f in focuses if f['requiresModule']], [(19, 'B')])

    def changed(self, name, old, new):
        with tempfile.TemporaryDirectory() as folder:
            for path in SOURCE.glob('*.typ'):
                shutil.copy(path, folder)
            path = Path(folder) / name
            text = path.read_text(encoding='utf-8')
            self.assertIn(old, text)
            path.write_text(text.replace(old, new, 1), encoding='utf-8')
            return ex.extract(Path(folder))[2:]

    def test_damage_to_the_source_is_reported(self):
        for name, old, new in (
                ('chapter-5.3-bellator.typ', 'limit: [Once per roll.', 'limits: [Once per roll.'),
                ('chapter-5.3-bellator.typ', '    [2], [#strong[Bodyguard]', '    [2a], [#strong[Bodyguard]'),
                ('chapter-5.3-bellator.typ', '@pb-ability-notation', '@pb-missing'),
                ('chapter-5.4-furcifer.typ', '=== 4.1', 'A stray rule.\n\n=== 4.1'),
                ('chapter-6.3-combat-focuses.typ', '- #strong[Tags:]', 'A stray rule.\n\n- #strong[Tags:]')):
            with self.subTest(new=new):
                report, failed = self.changed(name, old, new)
                self.assertTrue(failed, report)


if __name__ == '__main__':
    unittest.main()
