# Fonts

Three families, all under the SIL Open Font License 1.1, which permits self-hosting and
commercial use provided the licence travels with the files.

| Family | Role on the site | Licence | Source |
| --- | --- | --- | --- |
| Big Shoulders | Display: hero, section leads, Adapt lanes, wordmark | OFL 1.1 | fonts.google.com/specimen/Big+Shoulders |
| Inter | Body text | OFL 1.1 | fonts.google.com/specimen/Inter |
| IBM Plex Mono | Figures, labels, sources, the Analyse table | OFL 1.1 | fonts.google.com/specimen/IBM+Plex+Mono |

Downloaded 20 November 2026 from the Google Fonts API. Latin and Latin Extended subsets
only, since the site is English and Dutch. Big Shoulders and Inter are variable; IBM Plex
Mono is served as two static weights.

The `unicode-range` in `src/styles/fonts.css` means a visitor downloads the Latin Extended
files only if a character needs them, so the usual first load is the four Latin files.

**Before launch:** add the full OFL 1.1 text to this folder. Naming the licence is not the
same as distributing it, and the OFL asks for the latter.
