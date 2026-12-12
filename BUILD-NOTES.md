# Build notes — The Houseplant's Long Memory

Slug: u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
Bounty: https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
Gate: 1 to 200 characters, one line; brief: polite on the surface,
cutting underneath, one concrete detail of plant life, never explaining.

Entry text:
> Thank you for the sunlight and the kind words; I have been rationing my last three leaves since Tuesday, so water would be a lovely sequel.

## How it was built
- Read the bounty requirements and the kit RULES.txt gate.
- Kept the thanks sweet, the rationed leaves concrete, and the ask for
  water as an understated sequel rather than a complaint.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
