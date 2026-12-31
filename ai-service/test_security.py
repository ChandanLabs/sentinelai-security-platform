import unittest
from fastapi import HTTPException
from unittest.mock import patch

import main


class ServiceAuthenticationTests(unittest.TestCase):
    def test_missing_configuration_fails_closed(self):
        with patch.object(main, "SERVICE_API_KEY", ""):
            with self.assertRaises(HTTPException) as error:
                main.require_service_key("any-value")
        self.assertEqual(error.exception.status_code, 503)

    def test_missing_or_invalid_key_is_rejected(self):
        with patch.object(main, "SERVICE_API_KEY", "a" * 40):
            with self.assertRaises(HTTPException) as missing:
                main.require_service_key(None)
            with self.assertRaises(HTTPException) as invalid:
                main.require_service_key("wrong-key")
            with self.assertRaises(HTTPException) as unicode_header:
                main.require_service_key("é" * 40)
        self.assertEqual(missing.exception.status_code, 401)
        self.assertEqual(invalid.exception.status_code, 401)
        self.assertEqual(unicode_header.exception.status_code, 401)

    def test_valid_key_is_accepted(self):
        key = "sentinel-test-service-key-0123456789"
        with patch.object(main, "SERVICE_API_KEY", key):
            self.assertIsNone(main.require_service_key(key))


if __name__ == "__main__":
    unittest.main()
