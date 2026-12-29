# Networking and HTTP · Transport and TLS

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 5 · NET-007](#net-007) · [Rank 6 · NET-008](#net-008) · [Rank 13 · NET-009](#net-009) · [Rank 21 · NET-010](#net-010) · [Rank 26 · NET-011](#net-011) · [Rank 32 · NET-012](#net-012) · [Rank 37 · NET-013](#net-013) · [Rank 44 · NET-014](#net-014)

## NET-007

How does the TCP three-way handshake work? Why exchange sequence numbers in both directions?

*Rank 5 · Transport and TLS · Trace · Easy*

> [!success]- Interview answer
>
> TCP establishes two independent byte sequences. The client sends SYN with its initial sequence number. The server replies with SYN and an acknowledgement of the client’s SYN, including its own starting number. The client acknowledges the server’s SYN. This lets each endpoint learn the other’s sequence space and confirm communication in both directions. Completing the handshake establishes transport connectivity. TLS and application processing can still fail.

> [!example]- Reasoning and worked example
>
> The client sends SYN with sequence 100. The server replies with sequence 700 and acknowledgement 101. The client sends sequence 101 and acknowledgement 701. Each SYN consumes one sequence number. If the client then sends 20 bytes starting at 101 and they arrive in order, the server can acknowledge 121.

> [!question]- Interviewer follow-ups
>
> **Does a pure ACK consume a sequence number?** No. Payload bytes and the SYN and FIN flags advance sequence space.
>
> **What if the last ACK is lost?** The server may retransmit its SYN-ACK. A valid subsequent acknowledgement can complete establishment.
>
> **Does a TCP acknowledgement prove an order was stored?** It reflects transport-level receipt, without establishing application processing or durability.

> [!hint]- Quick revision
>
> Track each direction separately. ACK identifies the next expected byte.
>
> **Search terms** · TCP handshake, SYN, sequence number, acknowledgement
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-008

What does HTTPS protect? Walk through a normal TLS 1.3 handshake and explain certificate verification.

*Rank 6 · Transport and TLS · Explain · Medium*

> [!success]- Interview answer
>
> HTTPS protects HTTP data in transit against eavesdropping and modification and normally authenticates the server. In a full TLS 1.3 handshake the client sends supported options and a key share. The server chooses parameters and returns its share. The peers derive handshake keys. The server supplies its certificate chain, proof of possession and a Finished message. The client verifies the chain, validity, expected hostname and handshake proofs before completing the handshake.

> [!example]- Reasoning and worked example
>
> The browser requests shop.example.com through a CDN. A certificate trusted for api.example.com alone fails the hostname check even if its chain is valid. With a valid shop certificate, the CDN can decrypt the request as the TLS endpoint. Its connection to the origin needs its own protection.

> [!question]- Interviewer follow-ups
>
> **Does TLS authenticate the shopper?** Ordinary server authentication does not establish a user account. Use application authentication or an appropriate client certificate.
>
> **Is the URL path visible on the wire?** HTTP paths and query strings are encrypted on the TLS hop. Endpoints may still log them.
>
> **What can an observer still see?** Network addresses, traffic sizes and timing remain observable. Hostname exposure depends on DNS and handshake privacy.

> [!hint]- Quick revision
>
> Check peer identity and the protected hop. Identify where plaintext becomes available.
>
> **Search terms** · HTTPS, TLS 1.3, certificate chain, hostname validation
>
> [Reference](https://www.rfc-editor.org/rfc/rfc8446.html)
>
> [Related question NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-009

When would you choose TCP, UDP or QUIC for a service?

*Rank 13 · Transport and TLS · Compare · Medium*

> [!success]- Interview answer
>
> TCP supplies a reliable ordered byte stream and is widely supported for conventional client-server traffic. UDP supplies datagrams and leaves delivery, ordering and congestion behavior to the protocol above it. QUIC runs over UDP and provides encrypted connections, reliable streams, flow control and congestion control. I’d choose based on whether old data remains useful, whether independent streams should share a connection and what the network permits.

> [!example]- Reasoning and worked example
>
> A file transfer needs every byte, so a TCP-based or QUIC-based application protocol fits. A live game may prefer the latest position update over waiting for an obsolete update. A datagram protocol can discard stale updates by sequence number while still controlling its send rate. A browser using HTTP/3 gets QUIC transport without implementing reliability in application code.

> [!question]- Interviewer follow-ups
>
> **Does UDP guarantee one arrival for each send?** No. Datagrams can be lost, duplicated or reordered.
>
> **Is QUIC unreliable because it uses UDP?** Its streams implement reliability above UDP.
>
> **What if UDP is blocked?** A client supporting multiple HTTP versions can try a compatible TCP-based alternative.

> [!hint]- Quick revision
>
> Choose byte-stream reliability, datagram freshness or independent reliable streams deliberately.
>
> **Search terms** · TCP, UDP, QUIC, datagram, stream
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9000.html)
>
> [Related question NET-025](<04 - Networking and HTTP Connections and proxies.md#net-025>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-010

Does one TCP send correspond to one receive? Design framing for two consecutive messages.

*Rank 21 · Transport and TLS · Explain · Medium*

> [!success]- Interview answer
>
> TCP presents an ordered byte stream. The receiver can read part of a send or several sends together. I’d define a four-byte length in network byte order followed by exactly that many payload bytes. The reader accumulates a complete header, checks the length against a configured maximum, waits for the full payload and keeps any remaining bytes for the next frame. A partial final frame is an error.

> [!example]- Reasoning and worked example
>
> Send the UTF-8 messages cat and OK. Their lengths are three and two bytes. The first read might contain two header bytes, the next the remaining header and ca, and the third t plus the entire second frame. Only the third read completes cat. The decoder then continues using the remaining bytes to emit OK without another network read.

> [!question]- Interviewer follow-ups
>
> **Why count bytes rather than characters?** A UTF-8 character can occupy several bytes. The receiver must know exactly how many bytes to consume.
>
> **What if a length exceeds the allowed maximum?** Reject it before allocating a large buffer and follow the protocol’s error policy.
>
> **Can end-of-stream delimit a message?** Only if the protocol uses closure for that purpose. It cannot by itself separate multiple messages on a reusable connection.

> [!hint]- Quick revision
>
> Read a bounded length, accumulate the payload and preserve the next frame’s bytes.
>
> **Search terms** · TCP framing, partial reads, length prefix
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-011

How do TCP flow control and congestion control differ? What happens when a receiver stops reading?

*Rank 26 · Transport and TLS · Compare · Medium*

> [!success]- Interview answer
>
> Flow control protects the receiver’s buffer. The receiver advertises how many more bytes it can accept through its receive window. Congestion control protects the network path. The sender adjusts a congestion window using feedback such as acknowledgements and loss. Both constrain outstanding data. If the application stops reading, its receive buffer can fill and the advertised window can fall to zero even on a healthy network.

> [!example]- Reasoning and worked example
>
> Assume a congestion window of 64 KiB, an advertised receive window of 16 KiB and 12 KiB outstanding. Ignoring other limits, the sender has room for 4 KiB more. If the receiver advertises zero, ordinary new data waits. TCP can probe for a window update so a lost notification does not cause an indefinite stall.

> [!question]- Interviewer follow-ups
>
> **Does zero window mean the peer crashed?** No. Its TCP stack can still respond while the application is slow.
>
> **Would adding bandwidth fix this case?** A receiver that never drains its buffer remains the bottleneck.
>
> **How would you distinguish the two limits?** Compare advertised windows and application read rates with sender congestion metrics and retransmissions.

> [!hint]- Quick revision
>
> Outstanding data is bounded by the smaller window. Subtract bytes already in flight.
>
> **Search terms** · TCP flow control, receive window, congestion window, zero window
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-012

How does an orderly TCP close work? Why might one endpoint enter TIME_WAIT?

*Rank 32 · Transport and TLS · Trace · Medium*

> [!success]- Interview answer
>
> TCP closes the two directions independently. An endpoint sends FIN when it has no more bytes to send. Its peer acknowledges that FIN and can continue sending its own data. When the peer also finishes, it sends FIN and receives an acknowledgement. In this ordinary active close, the endpoint that sends the first FIN enters TIME_WAIT after acknowledging the peer’s FIN. That lets it acknowledge a repeated FIN and gives old segments time to expire before the connection identity is reused.

> [!example]- Reasoning and worked example
>
> A sends FIN at sequence 500. B acknowledges 501, sends its remaining response bytes and later sends FIN at sequence 900. A acknowledges 901 and enters TIME_WAIT. If the last acknowledgement is lost, B may repeat its FIN. A can acknowledge it again without delivering duplicate application data.

> [!question]- Interviewer follow-ups
>
> **Must closing always take four separate packets?** No. An acknowledgement and FIN can be combined when the peer is ready.
>
> **What does CLOSE_WAIT suggest?** The peer ended its sending direction and the local application has yet to close its side. Persistent accumulation warrants checking cleanup.
>
> **Is a large TIME_WAIT count automatically a leak?** It can reflect frequent normal active closes. Compare connection churn and port pressure.

> [!hint]- Quick revision
>
> FIN ends one direction and consumes one sequence number. TIME_WAIT protects the final exchange.
>
> **Search terms** · TCP half-close, FIN, TIME_WAIT, CLOSE_WAIT
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-013

A certificate works in the browser but fails in a Java client. What would you check without disabling verification?

*Rank 37 · Transport and TLS · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare the exact URL, resolved endpoint, proxy, runtime and error message. I’d check the certificate names against the requested host, check validity against the client clock and inspect the chain the server actually sent. Then I’d identify the trust store loaded by the running JVM. Browsers and Java can have different trusted roots and cached intermediates.

> [!example]- Reasoning and worked example
>
> A browser succeeds, while a fresh Java container reports path building failure. Both see the same leaf for api.example, but the server omits an intermediate that the browser cached. Configure the terminator to send the leaf and intermediates, then retry from a clean container with verification enabled.

> [!question]- Interviewer follow-ups
>
> **What if Java calls an IP?** The certificate needs a matching IP identity, or use the intended DNS name.
>
> **What if the issuer differs?** Check for a corporate proxy or different edge before changing trust.
>
> **Would you import the leaf?** Routine renewal would break that fix. Establish the correct chain to an approved trust anchor.

> [!hint]- Quick revision
>
> Check endpoint, identity, time, chain and actual trust store.
>
> **Search terms** · TLS Java PKIX hostname certificate intermediates
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9525.html)
>
> [Related question NET-008](<02 - Networking and HTTP Transport and TLS.md#net-008>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-014

What do SNI and ALPN do when multiple HTTPS applications share an address?

*Rank 44 · Transport and TLS · Explain · Medium*

> [!success]- Interview answer
>
> SNI carries the intended server name in the TLS ClientHello so a shared endpoint can select a certificate and configuration. ALPN lets the client offer application protocols and the server select one supported protocol, such as h2. The client still verifies the certificate identity. HTTP authority arrives later and helps route the individual request.

> [!example]- Reasoning and worked example
>
> Two domains share one IP. The client offers shop.example as SNI and h2 plus http/1.1 through ALPN. The edge returns a certificate covering shop.example and selects h2. The client then sends HTTP/2 frames with the request authority.

> [!question]- Interviewer follow-ups
>
> **Could a Host header fix a bad certificate?** Verification normally fails before that header is sent.
>
> **What if SNI is absent?** The edge may reject the handshake or choose a default configuration.
>
> **Does offering h2 guarantee it?** The server must select it. Check the negotiated result.

> [!hint]- Quick revision
>
> SNI selects the TLS host configuration. ALPN selects the application protocol.
>
> **Search terms** · TLS ClientHello SNI ALPN HTTP2 authority
>
> [Reference](https://www.rfc-editor.org/rfc/rfc7301.html)
>
> [Related question NET-013](<02 - Networking and HTTP Transport and TLS.md#net-013>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
