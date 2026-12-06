import unittest

from fastapi.testclient import TestClient

from app.main import app


class SimulationApiTests(unittest.TestCase):
    def setUp(self) -> None:
        self.client = TestClient(app)

    def test_health_reports_educational_mode(self) -> None:
        response = self.client.get("/api/health")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["mode"], "educational simulation")

    def test_protocol_catalog_includes_all_nine_protocols(self) -> None:
        response = self.client.get("/api/protocols")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            {protocol["name"] for protocol in response.json()},
            {"DNS", "TCP", "UDP", "IP", "HTTP", "HTTPS", "TLS", "DHCP", "FTP"},
        )

    def test_connection_simulation_normalizes_domain_and_describes_steps(self) -> None:
        response = self.client.post(
            "/api/simulations/connection",
            json={"domain": "  Google.com. "},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["domain"], "google.com")
        self.assertEqual(response.json()["mode"], "educational simulation")
        self.assertEqual(len(response.json()["steps"]), 6)
        self.assertEqual(response.json()["illustrative_ip"], "203.0.113.42")

    def test_connection_simulation_rejects_urls(self) -> None:
        response = self.client.post(
            "/api/simulations/connection",
            json={"domain": "https://google.com"},
        )

        self.assertEqual(response.status_code, 422)

    def test_packet_simulation_reassembles_message_in_order(self) -> None:
        response = self.client.post(
            "/api/simulations/packets",
            json={"message": "Hello, packets!", "packet_size": 5},
        )
        result = response.json()

        self.assertEqual(response.status_code, 200)
        self.assertEqual(result["mode"], "educational simulation")
        self.assertEqual(result["reassembled_message"], "Hello, packets!")
        self.assertEqual(
            [packet["sequence"] for packet in result["packets"]],
            [1, 2, 3],
        )
        self.assertTrue(all(packet["acknowledged"] for packet in result["packets"]))

    def test_packet_simulation_rejects_invalid_chunk_sizes(self) -> None:
        response = self.client.post(
            "/api/simulations/packets",
            json={"message": "Hello", "packet_size": 100},
        )

        self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()
