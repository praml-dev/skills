# Review checklist

Select checks relevant to the change; do not mechanically report every category.

- Correctness: boundary conditions, nullability, error handling, state transitions, invariants and resource lifecycle.
- Regression: changed callers, defaults, configuration, serialization and observable behavior.
- Concurrency: shared mutable state, synchronization, cancellation, ordering and atomicity.
- Transactions: rollback, isolation assumptions, transaction boundaries, retries and external side effects.
- Defensive security: authorization boundaries, input validation, sensitive data handling and safe defaults. Describe risks and remediation without exploit instructions.
- Compatibility: public APIs, schemas, migrations, deployment order and supported versions.
- Performance: unbounded work, unnecessary I/O, resource retention and scaling regressions supported by evidence.
- Tests: changed behavior, failure paths, meaningful assertions and regression coverage.

## Severity

Critical: credible catastrophic impact or fundamental safety failure.
High: substantial functional failure, data loss or serious security risk.
Medium: meaningful defect under plausible conditions.
Low: limited but concrete defect worth correcting.

Explain the triggering conditions and impact. Do not inflate severity based solely on a theoretical possibility. Report uncertainty separately. A passing test suite does not establish absence of defects.
