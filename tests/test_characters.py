"""Tests use only the public gallery files."""
import json
from pathlib import Path
from types import SimpleNamespace
import unittest

from tools import characters as catalog


class CharacterIndexTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cards = catalog.records()

    def test_number_and_slug_are_unambiguous(self):
        self.assertEqual(len(self.cards), 427)
        for c in self.cards:
            self.assertIs(catalog.exact(self.cards, f"{c['id']:04d}"), c)
            self.assertIs(catalog.exact(self.cards, c["slug"]), c)
            self.assertEqual(catalog.summary(c)["url"].split("=")[-1], c["slug"])

    def test_name_search_keeps_namesakes_separate(self):
        exact = catalog.execute(SimpleNamespace(action="search", query="县城陆国富", exact_name=True))
        self.assertEqual([c["id"] for c in exact["cards"]], ["0005", "2978"])
        self.assertEqual([len(c["works"]) for c in exact["cards"]], [31, 1])
        self.assertEqual(catalog.exact(self.cards, "０４１４")["name"], "上一位理发师")
        with self.assertRaises(ValueError):
            catalog.exact(self.cards, "县城陆国富")

    def test_work_uses_only_primary_references(self):
        data = catalog.execute(SimpleNamespace(action="work", number=260))
        self.assertEqual([c["id"] for c in data["cards"]], ["0005", "0414", "0866", "1122", "2675"])
        case = catalog.execute(SimpleNamespace(action="sources", character="1122"))
        self.assertEqual(len(case["index_sources"]), 1)
        self.assertEqual(len(case["dossier_coverage"]), 17)

    def test_public_files_and_attribution(self):
        count = 0
        for c in self.cards:
            directory = catalog.GALLERY / "characters" / c["slug"]
            self.assertTrue((directory / "dossier.md").is_file())
            self.assertIsInstance(json.loads((directory / "dossier.json").read_bytes()), dict)
            for name in [c["portrait"], *(v["image"] for v in c["variants"])]:
                p = directory / name
                self.assertEqual(p.resolve(), p)
                self.assertTrue(p.is_file() and p.stat().st_size)
                count += 1
            credit = catalog.cite(c)
            self.assertIn(catalog.CREDIT, credit)
            self.assertIn(catalog.CC, credit)
            self.assertIn(c["slug"], credit)
        self.assertEqual(count, 931)

    def test_public_index(self):
        public = catalog.publication_index(self.cards)
        self.assertEqual(len(public["works"]), 263)
        self.assertEqual(public["different"], 114)
        self.assertEqual(sum(len(c["works"]) for c in public["cards"]), 1031)
        self.assertTrue(all(not Path(c["image"]).is_absolute() for c in public["cards"]))

    def test_invalid_lookups_return_no_assumed_identity(self):
        for text in ("missing", "0005-wrong", "0000", "../index.json", "", "0414a"):
            with self.assertRaises(ValueError):
                catalog.exact(self.cards, text)
        with self.assertRaises(ValueError):
            catalog.execute(SimpleNamespace(action="work", number=-1))
        with self.assertRaises(ValueError):
            catalog.execute(SimpleNamespace(action="search", query="  ", exact_name=False))


if __name__ == "__main__":
    unittest.main()
