# Northline Systems — Engineering Standards

**Version:** 2025-Q2 (supersedes 2024-Q4)  
**Owner:** Platform Engineering  
**Classification:** Internal — All engineers

## Code review

Every production change requires at least one reviewer from the owning squad. Security-sensitive paths (authentication, billing, PII handlers) require review from the Security Champions roster.

## Branch naming

Use `type/short-description` — for example `feat/retrieval-metrics` or `fix/chunk-overlap`.

## Testing

- Unit tests are mandatory for business logic.
- Integration tests are required for database migrations and external provider adapters.
- End-to-end tests run nightly against the staging environment.

## Observability

All services must emit structured JSON logs with `trace_id`, `request_id`, and `service` fields. Metrics use OpenTelemetry conventions.

## Deprecated policy

The 2024 incident runbook that referenced PagerDuty project `NS-LEGACY` is retired. Use the process in `incident-response.md`.