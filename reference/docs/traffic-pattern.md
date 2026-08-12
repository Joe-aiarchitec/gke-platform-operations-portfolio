# Reference traffic pattern

```mermaid
flowchart LR
  Client[Client] --> CDN[CDN / DNS / TLS boundary]
  CDN --> Gateway[Gateway / L7 load balancing]
  Gateway --> Nginx[NGINX traffic entry]
  Nginx --> Service[Kubernetes Service]
  Service --> Pods[Application Pods]
```

## Operational intent

- L7 routing handles HTTPS, host/path rules, health checks, and standard HTTP traffic.
- NGINX is the controlled application ingress boundary for upstream timeout, keepalive, headers, and log correlation.
- Services provide stable in-cluster discovery; Pods remain replaceable through rolling deployment and HPA.
- WebSocket or high-connection paths require explicit testing of timeout, connection limits, upstream health, and client IP trust boundaries.

All names, addresses, and host rules are intentionally omitted. Each live implementation requires independent DNS, TLS, security, capacity, and rollback review.
