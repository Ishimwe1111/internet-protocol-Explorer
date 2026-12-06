const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";

async function request(path, options) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Couldn't reach the learning server. Check that the FastAPI backend is running.",
    );
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail;
    throw new Error(
      typeof detail === "string"
        ? detail
        : "The server couldn't complete this simulation. Please try again.",
    );
  }

  return response.json();
}

export function getProtocols() {
  return request("/api/protocols");
}

export function simulateConnection(domain) {
  return request("/api/simulations/connection", {
    method: "POST",
    body: JSON.stringify({ domain }),
  });
}

export function simulatePackets(message, packetSize) {
  return request("/api/simulations/packets", {
    method: "POST",
    body: JSON.stringify({ message, packet_size: packetSize }),
  });
}
