# GKE Platform Operations Reference

> **Status: local portfolio scaffold.** This repository contains newly written, sanitized examples only. It contains no company source code, domains, IP addresses, credentials, internal configurations, production logs, or copied runbooks.

## What this demonstrates

A production-oriented Kubernetes operating model based on my DevOps/SRE experience:

- Helm-managed `demo`, `stage`, and `prod` workloads with resource requests/limits, probes, and HPA.
- CI validation that lints and renders every environment before deployment is considered.
- A documented Gateway/L7 → NGINX → Kubernetes Service traffic boundary.
- Prometheus alert examples for availability, CPU throttling, and memory pressure.
- A maintenance and rollback runbook that emphasizes verification and fast recovery.

## Experience context

I have operated GKE/Kubernetes environments across DEMO, STAGE, and PROD; managed Helm releases, node-pool scaling/upgrades, resource tuning, CI/CD, Google Gateway/Load Balancer → NGINX traffic paths, CDN/DNS/TLS, Prometheus/Grafana monitoring, and incident RCA. The files here are an original reference implementation—not a reproduction of any employer environment.

## Repository layout

```text
helm/reference-api/     Sample chart and environment values
ci/gitlab-ci.yml        Lint and render gates
docs/traffic-pattern.md Sanitized traffic architecture
observability/          PrometheusRule examples
runbooks/               Maintenance and rollback procedure
```

## Local validation

```bash
helm lint helm/reference-api
helm template reference-api helm/reference-api -f helm/reference-api/envs/demo.yaml >/dev/null
helm template reference-api helm/reference-api -f helm/reference-api/envs/stage.yaml >/dev/null
helm template reference-api helm/reference-api -f helm/reference-api/envs/prod.yaml >/dev/null
```

The manifests use `example.invalid` and placeholder values intentionally. They are not deployable to a live environment without project-specific review.
