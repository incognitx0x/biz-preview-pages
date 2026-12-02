import json
import os
import tempfile
import unittest

from scripts.new_demo import create_preset


class TestPresets(unittest.TestCase):
    def test_all_demos_valid_json(self):
        demos_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "demos")
        files = [f for f in os.listdir(demos_dir) if f.endswith(".json")]
        self.assertGreaterEqual(len(files), 4)
        for fname in files:
            with open(os.path.join(demos_dir, fname), "r", encoding="utf-8") as f:
                data = json.load(f)
            for req in ("name", "theme", "headline", "metrics", "slotOptions", "services", "steps", "reviews", "wa"):
                self.assertIn(req, data)
            self.assertGreaterEqual(len(data["services"]), 3)
            self.assertGreaterEqual(len(data["metrics"]), 3)
            self.assertGreaterEqual(len(data["steps"]), 3)

    def test_create_preset(self):
        demos_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "demos")
        with tempfile.TemporaryDirectory() as tmp:
            with open(os.path.join(demos_dir, "clinic.json"), "r", encoding="utf-8") as src:
                with open(os.path.join(tmp, "clinic.json"), "w", encoding="utf-8") as dst:
                    dst.write(src.read())
            slug = create_preset("Metro Dental", "clinic", "Patna", "+91 98765 43210", "+91 98765 43210", tmp)
            self.assertEqual(slug, "metro-dental")
            with open(os.path.join(tmp, "metro-dental.json"), "r", encoding="utf-8") as f:
                created = json.load(f)
            self.assertEqual(created["name"], "Metro Dental")
            self.assertEqual(created["wa"], "919876543210")


if __name__ == "__main__":
    unittest.main()
