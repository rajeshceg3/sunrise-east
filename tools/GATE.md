# The gate for this app

Measurements come from the page itself: `document.documentElement.scrollHeight` against
`innerHeight`, `scrollWidth` against `innerWidth`, the smallest computed font-size on any element
with visible text, the smallest control box, the caption's top against the stage's bottom, and any
error thrown since load.

Six widths: 320x568, 390x844, 412x915, 768x1024, 1280x800, 1440x900.

## The rule that came out of the data file

Where an app shows a number that a published source also publishes, either match the source or do
not show the number. Not "close enough": a number on a screen is a claim.

This app began by printing each day's sunrise time. Checked against timeanddate's Chennai table, the
times were one to two minutes out (1 Mar 06:26 against 06:24, 1 Dec 06:16 against 06:15). The
azimuths matched the same table to the whole degree it prints. So the clock came off the screen and
the mark stayed. If a time ever goes back on, it comes from the table, not from the arithmetic.

Same rule for dates: the table prints whole degrees, so it cannot settle which day the azimuth
crosses 90. The ending therefore says the shape - the band comes back, and the mornings on the east
line are the ones in March and September - and names no day.

## Known serving difference

Netlify injects two blocks into this site's HTML on the way out: a comment naming the site and a
script tag for its own HUD. The served file is 535 bytes longer than the repo file. Neither is in
the repo. Any served-bytes check on this site strips those two anchored blocks and says so; a check
that does not strip them will report a false mismatch, and a stripper that removes anything else is
doing too much.

## Measured, 28 Dec 2026, served build 6b31f9db77ac

Driven end to end at each width: a tap on the sky, the button, the slider to day 365.

| width | scroll height vs viewport | scroll width vs viewport | smallest font | smallest control | caption below stage | child's mark still there |
|---|---|---|---|---|---|---|
| 320x568 | 568 = 568 | 320 = 320 | 14 | 48 | 47px | yes |
| 390x844 | 844 = 844 | 390 = 390 | 14 | 48 | 47px | yes |
| 412x915 | 915 = 915 | 412 = 412 | 14 | 48 | 47px | yes |
| 768x1024 | 1024 = 1024 | 768 = 768 | 14 | 48 | 47px | yes |
| 1280x800 | 800 = 800 | 1280 = 1280 | 14 | 48 | 47px | yes |
| 1440x900 | 900 = 900 | 1440 = 1440 | 14 | 48 | 47px | yes |

Zero console errors at every width. The ending, as it stands, says the shape and names no day.

Note for whoever runs this next: `cloud_browser set-viewport` takes no `--tab-id`. Passing one makes
every call in the loop fail, and the measurements all come back at the default 1280x720 while looking
like six passes. Check that the reported width matches the width you asked for before trusting a row.

## The red cases, and that they went red

Each was injected into the live page after the lesson had been driven to its last step, and each was
measured with the same instrument the green uses. 28 Dec 2026, served build 6b31f9db77ac.

| # | defect injected | measurement | observed | verdict |
|---|---|---|---|---|
| 1 | the caption at 13px | smallest font on visible text | 13 | FAIL, caught |
| 2 | an in-flow 2000px element | scroll width against viewport | 2432 vs 1280 | FAIL, caught |
| 3 | the panel pulled up 120px | caption top against stage bottom | -73 | FAIL, caught |
| 4 | the child's mark wiped at the redraw | `#mine circle` count after the last step | 0 | FAIL, caught |

Case 4 is this app's own failure mode and the only one a screenshot would not show: the year's
marks can redraw correctly while the child's own mark quietly goes missing, and the app still looks
finished. The measurement is taken after the last step, not before it.

All four were watched to go red before the green above was trusted.
