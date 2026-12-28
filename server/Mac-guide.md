# GTA Free STEM on this Mac

Double-click **Open-GTA-Free-STEM.command** in Finder. Keep the Terminal window open while you explore. The first launch expands about 255 MB of local web files. Press **Control-C** in that window to stop. Relaunch with the same file.

Keep the scripts next to the **runtime** folder. If Finder displays the script as text, drag it into Terminal and press Return. This copy uses Node.js 22.13 or newer with built-in SQLite and listens on port 4327 on this Mac only. No external hosting or paid API key is needed.

## Check before sharing

Open **Source-review.html** to search the local evidence by provider, program, section, URL or record ID. The report is an offline snapshot. Its links open public websites. Use **Show → Needs review** to see questionable links, ambiguous schedules and excluded leads. A direct page match means the page responded with HTTP 200 and contained the expected details. An index match confirms the publisher listed that exact address. Individual checks cover a sample of library events.

For fresh link evidence, double-click **Recheck-Sources.command** with internet access. This reads approved public sites, the two library indexes and public Bluesky and Mastodon feeds. It updates the report and local database. Reload open tabs to use the results. A second run within 15 minutes is skipped. A nonzero exit status flags checks that need attention. Check the report even when the command returns a warning. A widespread outage can leave older evidence in use for unreachable providers. No sign-in, submission or posting takes place.

This release contains a December 28, 2026 snapshot. Review or refresh library and community records by **January 11, 2027**. Review current student records before **January 27**. An event can end or fill up sooner. A link check cannot renew the underlying eligibility, price or availability evidence. New social leads need organizer confirmation and a human review before inclusion. Rebuild the local release to replace the snapshot. Use the source archive’s server guide for details.

## A quick tour

1. Search Browse for “robotics for kids”, then “Civic Tech Toronto”. Expand **What you’ll do** to see the organizer page and public post. Try “storytime” to compare branches and choose a session by month. Bookmark one and check Saved.
2. Select a day or week. On a phone, Browse opens in List. Try the 3D view in Map. It shows library locations and needs free OpenFreeMap tiles over the internet. The list works without those tiles.
3. Open Volunteering. Search “galaxies” for a self-guided project or “cyber” for online mentoring. Compare the hours documentation and ask your school what it accepts.
4. Open Scholarships. Search “Ontario Tech” for a robotics scholarship or “Horatio Alger” for a Grade 11 application. See Key dates for deadlines. Save one, open My plan, set a stage and follow-up date, and download a calendar reminder.
5. Open Hours notebook, record a test shift and export CSV. This is a personal record. Only your school can confirm credit.
6. The seasonal icon previews Winter, Valentine’s and Classic in this tab. **Follow the calendar** uses Toronto dates. Winter starts December 1, Valentine’s takes priority for all of February and Classic returns March 1. Turn off snow or hearts at any time. Reduced motion is respected.

## Privacy and limitations

The student plan is linked to a cookie for this browser profile and port. Clearing cookies removes access. The local SQLite file in `runtime/.local-data` is unencrypted. Use sample data on shared devices. Plans expire after 180 inactive days and are cleaned up on the next plan request. Saved activities, filters and the hours notebook stay in browser storage. The source report uses the bundled catalogue and public evidence only. The preview sends no applications, notifications or support tickets. Applications and registrations happen on provider websites. Most navigation and browse controls are multilingual. Student and support content is primarily English.
