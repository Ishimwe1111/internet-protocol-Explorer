import re
from typing import Annotated

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field, field_validator

app = FastAPI(
    title="Internet Protocol Explorer",
    description=(
        "An educational API for simulated internet protocol demonstrations. "
        "Simulations never perform real network operations."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

PROTOCOLS = [
    {
        "name": "DNS",
        "full_name": "Domain Name System",
        "category": "Core",
        "layer": "Application",
        "description": (
            "DNS looks up the internet address that belongs to a website name, "
            "so your browser knows which server to ask."
        ),
        "analogy": "Like looking up a person's phone number in a contact list.",
        "example": "Before opening example.com, your browser needs its server's address.",
        "use_case": "Finds the address for the domain name you type into your browser.",
    },
    {
        "name": "TCP",
        "full_name": "Transmission Control Protocol",
        "category": "Transport",
        "layer": "Transport",
        "description": (
            "TCP sends data in numbered pieces and checks that they arrived "
            "in order. If a piece goes missing, it can request another copy."
        ),
        "analogy": "Like sending numbered pages and checking that the whole book arrived.",
        "example": "A webpage can arrive as many small pieces that your device assembles.",
        "use_case": "Provides reliable, ordered delivery for many web connections.",
    },
    {
        "name": "UDP",
        "full_name": "User Datagram Protocol",
        "category": "Transport",
        "layer": "Transport",
        "description": (
            "UDP sends small messages quickly without waiting to check that "
            "each one arrived. It is useful when speed matters more than a retry."
        ),
        "analogy": "Like calling out updates in a conversation instead of confirming every word.",
        "example": "Live voice or video can use UDP when a late update is no longer useful.",
        "use_case": "Supports fast-moving activities where small gaps can be acceptable.",
    },
    {
        "name": "IP",
        "full_name": "Internet Protocol",
        "category": "Network",
        "layer": "Internet",
        "description": (
            "IP gives network data source and destination addresses and helps "
            "routers move it from one network to another."
        ),
        "analogy": "Like writing return and delivery addresses on a parcel.",
        "example": "Each packet needs a destination address to travel to the right server.",
        "use_case": "Addresses devices and routes packets between connected networks.",
    },
    {
        "name": "HTTP",
        "full_name": "Hypertext Transfer Protocol",
        "category": "Core",
        "layer": "Application",
        "description": (
            "HTTP is a set of rules browsers and web servers use to request "
            "and share pages and other web content."
        ),
        "analogy": "Like the format for asking a librarian for a book and receiving it.",
        "example": "Your browser asks a website for a page and receives the page data.",
        "use_case": "Powers the requests and responses behind websites and web apps.",
    },
    {
        "name": "HTTPS",
        "full_name": "HTTP Secure",
        "category": "Security",
        "layer": "Application",
        "description": (
            "HTTPS is HTTP sent over an encrypted connection. It helps keep "
            "information private while it travels between a browser and a website."
        ),
        "analogy": "Like sending a letter inside a sealed envelope instead of on a postcard.",
        "example": "The lock icon in a browser indicates that a page is using HTTPS.",
        "use_case": "Helps protect website requests and responses while they travel.",
    },
    {
        "name": "TLS",
        "full_name": "Transport Layer Security",
        "category": "Security",
        "layer": "Security",
        "description": (
            "TLS helps two devices agree on an encrypted connection, so "
            "information sent over it is harder for others to read or change."
        ),
        "analogy": "Like agreeing on a secret code before starting a conversation.",
        "example": "A secure HTTPS page uses TLS to protect the connection.",
        "use_case": "Protects information on many connections, including HTTPS websites.",
    },
    {
        "name": "DHCP",
        "full_name": "Dynamic Host Configuration Protocol",
        "category": "Network",
        "layer": "Application",
        "description": (
            "DHCP helps devices automatically receive network addresses and "
            "other settings when they join a network."
        ),
        "analogy": "Like being given a temporary room number when you check in.",
        "example": "When you connect your laptop to Wi-Fi, DHCP can give it a network address.",
        "use_case": "Makes it easier for new devices to join a network without manual setup.",
    },
    {
        "name": "FTP",
        "full_name": "File Transfer Protocol",
        "category": "Transfer",
        "layer": "Application",
        "description": (
            "FTP is an older set of rules for transferring files between "
            "computers. More secure alternatives are commonly used today."
        ),
        "analogy": "Like a dedicated delivery service just for moving files.",
        "example": "A user might use an FTP client to transfer files to a server.",
        "use_case": "Introduces the idea of transferring files using dedicated network rules.",
    },
]

CONNECTION_STEPS = [
    {
        "protocol": "DHCP",
        "title": "Your device joins the network",
        "description": "It gets the local network settings it needs to start its trip.",
    },
    {
        "protocol": "DNS",
        "title": "Your browser finds the address",
        "description": "It asks the internet's directory which pretend address belongs to your domain.",
    },
    {
        "protocol": "IP",
        "title": "Packets get a destination",
        "description": "Each pretend packet gets an address so it can head toward the right server.",
    },
    {
        "protocol": "TCP",
        "title": "A reliable connection is arranged",
        "description": "Your browser and the server get ready to send and check data in order.",
    },
    {
        "protocol": "TLS",
        "title": "Both sides agree on privacy",
        "description": "They prepare an encrypted connection to help protect what is shared.",
    },
    {
        "protocol": "HTTPS",
        "title": "The page makes its way home",
        "description": "A pretend secure web request brings the page's pieces back to your screen.",
    },
]

DOMAIN_PATTERN = re.compile(
    r"^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$",
    re.IGNORECASE,
)


class ConnectionRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    domain: Annotated[str, Field(min_length=1, max_length=253)]

    @field_validator("domain")
    @classmethod
    def validate_domain(cls, value: str) -> str:
        normalized = value.rstrip(".").lower()
        if not DOMAIN_PATTERN.fullmatch(normalized):
            raise ValueError("Enter a domain such as google.com, not a URL.")
        return normalized


class PacketRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    message: Annotated[str, Field(min_length=1, max_length=280)]
    packet_size: Annotated[int, Field(ge=4, le=36)] = 10


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "mode": "educational simulation"}


@app.get("/api/protocols")
def list_protocols() -> list[dict[str, str]]:
    return PROTOCOLS


@app.post("/api/simulations/connection")
def simulate_connection(request: ConnectionRequest) -> dict[str, object]:
    """Describe a fictional web connection without performing network requests."""
    return {
        "mode": "educational simulation",
        "domain": request.domain,
        "illustrative_ip": "203.0.113.42",
        "steps": CONNECTION_STEPS,
    }


@app.post("/api/simulations/packets")
def simulate_packets(request: PacketRequest) -> dict[str, object]:
    """Split sample text into pretend packets; do not send it over a network."""
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=422, detail="Write a message before sending it.")

    payloads = [
        message[index : index + request.packet_size]
        for index in range(0, len(message), request.packet_size)
    ]
    return {
        "mode": "educational simulation",
        "message_length": len(message),
        "packet_size": request.packet_size,
        "packets": [
            {"sequence": index, "payload": payload, "acknowledged": True}
            for index, payload in enumerate(payloads, start=1)
        ],
        "reassembled_message": "".join(payloads),
    }
