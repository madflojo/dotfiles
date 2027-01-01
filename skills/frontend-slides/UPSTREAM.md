# Frontend Slides upstream source

Zara Zhang's [Frontend Slides](https://github.com/zarazhangrui/frontend-slides)
is distributed under the [MIT License](LICENSE). This copy comes from
[upstream commit 9906a34d640d](https://github.com/zarazhangrui/frontend-slides/tree/9906a34d640d2111f724544cbc50f7f130569ae1).

The standalone skill, its resources and upstream README are retained.
The upstream Claude marketplace wrapper, its duplicate skill tree and the
upstream checkout's ignore file are excluded. For dotfiles installs,
select the frontend-slides skill from the local checkout.

## Local maintenance

The PowerPoint extractor visits nested groups and includes visible table
cell text in row order. To test conversion with the optional
`python-pptx` dependency available, run from this package directory:

```sh
python3 -B -m unittest discover -s tests -v
```
