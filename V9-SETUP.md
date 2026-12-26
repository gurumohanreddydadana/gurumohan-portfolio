# Portfolio V9 rollout

## Phase 1: acknowledgements

Resolve lead sync HTTP 401 first. Install the updated automation/Leads.gs in the existing private Apps Script project. Preserve columns A–M; reserve N for acknowledgements. Test with your own address. Set ACK_ENABLED_AT in Script Properties to the current UTC ISO timestamp only when ready to enable external acknowledgements for newly created pending leads. Remove the property to disable. A Sending marker requires manual review if execution was interrupted; do not blindly retry. Review mail quotas and abuse risks before activation.

## Remaining phases (not implemented)

- Calendar advanced service and Google Meet invitations only for confirmed agreed times.
- AI scoring with human review and minimal personal data.
- Responsive portfolio redesign.
- Cloudflare Access and verified JWT authorization for admin routes, preserving independent sync authentication.
- Privacy-aware traffic source and conversion analytics.
- Security, accessibility, performance and regression tests before production merge.
