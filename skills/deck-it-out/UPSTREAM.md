# Frontend Slides upstream source

Zara Zhang's [Frontend Slides](https://github.com/zarazhangrui/frontend-slides)
is distributed under the [MIT License](LICENSE). This copy comes from
[upstream commit 9906a34d640d](https://github.com/zarazhangrui/frontend-slides/tree/9906a34d640d2111f724544cbc50f7f130569ae1).

The standalone skill, its resources and upstream README are retained.
The upstream Claude marketplace wrapper, its duplicate skill tree and the
upstream checkout's ignore file are excluded. For dotfiles installs,
select `deck-it-out` from the local checkout. Commands and names in the
upstream README refer to the original distribution. To install the maintained
copy from a dotfiles checkout, select the package by its current name:

```sh
gh skill install . deck-it-out --from-local --agent codex --scope project
```

## Local maintenance

The PowerPoint extractor visits nested groups and includes visible table
cell text in row order. To test conversion with the optional
`python-pptx` dependency available, run from this package directory:

```sh
python3 -B -m unittest discover -s tests -v
```

Single-file deployment stages only explicitly selected assets
and cleans up an owned staging directory. PDF export serves files only
from the deck directory over loopback and resolves the output path before
using scratch space. The local shell tests use CLI stubs:

```sh
bash tests/test_deploy_staging.sh
bash tests/test_export_location.sh
```

Deck Stage keeps keyboard-focused controls visible, preserves native Space
activation and reports slide changes to its parent window. Native print shows
reveal content on every slide. To exercise
these behaviors offline, run the browser tests with Node.js, Playwright and
Chrome available:

```sh
node --test tests/test_browser_behavior.cjs
```
