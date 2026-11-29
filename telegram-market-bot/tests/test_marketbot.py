import asyncio
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace

import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import main as market


class MarketBotTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.original_db_path = market.DB_PATH
        market.DB_PATH = str(Path(self.temp_dir.name) / "test.sqlite3")

    def tearDown(self):
        market.DB_PATH = self.original_db_path
        self.temp_dir.cleanup()

    def test_module_import_does_not_require_live_credentials(self):
        self.assertIsNone(market.bot)

    def test_owner_check_matches_numeric_user_id(self):
        old_owner = market.OWNER_ID
        try:
            market.OWNER_ID = 456789
            self.assertTrue(market.is_owner(SimpleNamespace(from_user=SimpleNamespace(id=456789))))
            self.assertFalse(market.is_owner(SimpleNamespace(from_user=SimpleNamespace(id=123))))
            self.assertFalse(market.is_owner(SimpleNamespace(from_user=None)))
        finally:
            market.OWNER_ID = old_owner

    def test_schedule_clock_validation(self):
        self.assertEqual(market.parse_clock("09:00"), (9, 0))
        self.assertEqual(market.parse_clock("20:45"), (20, 45))
        for invalid in ("24:00", "12:60", "9", "09:00:00", "abc"):
            with self.subTest(invalid=invalid):
                with self.assertRaises(RuntimeError):
                    market.parse_clock(invalid)

    def test_destination_database_round_trip_and_remove(self):
        market.save_destination(-100123, "Test group", "group")
        self.assertEqual(market.destinations(), [(-100123, "Test group", "group")])
        market.remove_destination(-100123)
        self.assertEqual(market.destinations(), [])


if __name__ == "__main__":
    unittest.main()
