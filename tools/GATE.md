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

## Red cases to write before this app is trusted

Not written yet. The three to carry over from the last app: text below the floor, an element that
overflows the viewport, and the caption pulled up over the stage. Add one for this app's own
failure: the child's mark disappearing when the year's marks redraw, which the measurement is
`#mine circle` count after the last step.
