const labels = { observed: 'Observed current', historical: 'Observed history', 'source-inspected': 'Source-inspected', proposed: 'Proposed', approved: 'Approved', transition: 'Planned transition' };

export { labels };

export function layout({ page, title, revision, draft, digest, escape, relative, navigation }) {
  const link = (route, label) => `<a href="${escape(relative(page.route, route))}">${escape(label)}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' file:; style-src 'self' file: 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>${escape(page.title)} · ${escape(title)}</title>
<link rel="stylesheet" href="${relative(page.route, 'static/handbook.css')}">
<script defer src="${relative(page.route, 'static/mermaid.min.js')}"></script>
<script defer src="${relative(page.route, 'static/diagrams.js')}"></script>
</head>
<body>
<a class="skip" href="#blueprint:main">Skip to content</a>
<header><div>${link('index.html', title)}<p>${draft ? 'Draft working tree · base revision' : 'Git revision'} <code title="${revision}">${revision.slice(0, 12)}</code>${draft ? ` · inputs <code title="${digest}">${digest.slice(0, 12)}</code>` : ''}</p></div></header>
<div class="frame">
<nav aria-label="Handbook"><ul>${navigation.map(item => `<li>${item === page ? `<span aria-current="page">${escape(item.title)}</span>` : link(item.route, item.title)}</li>`).join('')}</ul></nav>
<main id="blueprint:main">${page.html}</main>
</div>
</body></html>\n`;
}
