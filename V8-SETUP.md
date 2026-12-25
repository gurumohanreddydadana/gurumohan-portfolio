# V8 activation
- Complete ADMIN-SETUP.md, LEADS-SETUP.md and AI-SETUP.md. Apply rate limiting to /api/chat and /api/match. Do not paste confidential JDs.
- Estimator defaults to $25/hour as an editable example, not an agreed rate. Lead priority is a simple review heuristic based on enquiry completeness/type, not a candidate ranking.
- Follow-up emails are owner-only reminders after 48 hours for pending leads. No unsolicited external messages. Replace the existing Apps Script with the updated Code.gs; keep the existing trigger and private sheet. Test with dummy data.
- Enable Cloudflare Web Analytics for the Pages project in the dashboard (not active yet). Dashboard counts cover the latest 500 leads, not lifetime totals.
- Push source to GitHub, enable branch protection requiring Validate portfolio, connect Cloudflare Pages to main. Use a separate static output directory containing only public HTML/CSS/JS and assets; do not publish integrations, schema or setup docs. Keep functions at project root. Set pages_build_output_dir to ./public and build command `bash build.sh` in Pages. Configure secrets/bindings separately. No production deployment has been performed.
