# Fluent UI VRT artifact proof

Controlled GitHub Actions proof for validating whether an untrusted pull-request artifact can preserve symbolic links and whether the trusted `workflow_run` consumer can later follow those links with the same `globby` + `copyFile` pattern used by `vr-approval-cli@0.5.1`.
