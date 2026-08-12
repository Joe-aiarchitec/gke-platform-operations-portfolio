# Maintenance and rollback reference runbook

## Before a change

1. Record the target environment, chart version, image tag, and change reason.
2. Confirm deployment health, replica readiness, error rate, latency, and alert state.
3. Render the exact Helm values that will be used and review the diff.
4. Confirm the prior known-good release and the rollback command.

## During the change

1. Deploy one environment at a time: demo → stage → production.
2. Watch rollout progress and verify readiness probes, endpoints, logs, and key dashboards.
3. Pause when error rate, latency, connection failures, or resource saturation materially regress.

## Rollback

1. Stop further rollout activity.
2. Roll back to the recorded known-good Helm revision.
3. Verify readiness, service endpoints, user-facing health checks, and monitoring recovery.
4. Capture the timeline, evidence, mitigation, and follow-up actions for RCA.

## Important

This is a reference procedure. Production commands, approvers, environment names, SLOs, and maintenance communication must be adapted to the actual system.
