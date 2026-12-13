# bl-design-system Agent Instructions

## Feature organization

- Keep each feature's code, components, hooks, API and server logic, styles, tests, and docs together in a dedicated folder or module, such as `features/<feature>/` or the repository's existing equivalent.
- Reserve shared folders such as `ui`, `lib`, and `utils` for genuinely shared code.
- Follow the repository's existing structure. Keep working code outside the task in place and preserve existing behavior. Propose worthwhile cleanup in a separate draft PR.
- In every PR description, list the paths where the feature's files live.
