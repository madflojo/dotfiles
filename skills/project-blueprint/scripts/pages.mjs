import { posix } from 'node:path';
import MarkdownIt from 'markdown-it';
import { parseFragment } from 'parse5';
import { reference, requireThat } from './inputs.mjs';

const md = new MarkdownIt({ html: false });
export const escape = value => md.utils.escapeHtml(String(value));
export const withoutFrontMatter = text => text.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n/, '');

function slug(text) {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}

export function relative(from, to) {
  const href = posix.relative(posix.dirname(from), to);
  return href.startsWith('.') ? href : './' + href;
}

export function inspect(html, visit) {
  function walk(node) {
    visit(node.tagName, Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value])));
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(parseFragment(html));
}

export function markdown(text, page, pages, pending) {
  const tokens = md.parse(withoutFrontMatter(text), {});
  const headings = new Set();
  page.links = new Set();
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open') {
      const heading = tokens[index + 1].children.map(child => child.content).join('');
      const base = slug(heading) || 'section';
      let id = base;
      for (let n = 1; headings.has(id); n++) id = `${base}-${n}`;
      headings.add(id);
      token.attrSet('id', id);
      if (token.tag === 'h1' && !page.title) page.title = heading;
    }
    if (token.type === 'fence' && token.info.trim() === 'mermaid') {
      const diagram = withoutFrontMatter(token.content).replace(/^%%\{[^\n]*\}%%\s*$/gm, '').trim();
      requireThat(!/^\s*---|%%\{/m.test(diagram), `Unsupported Mermaid configuration in ${page.source}`);
      token.type = 'html_block';
      token.content = `<pre class="mermaid">${escape(diagram)}</pre>\n`;
    }
    for (const child of token.children ?? []) {
      const kind = { link_open: 'href', image: 'src' }[child.type];
      if (!kind) continue;
      const url = child.attrGet(kind);
      if (kind === 'href' && /^(https?:\/\/|mailto:)/i.test(url)) continue;
      const { target, fragment } = reference(page.source, url);
      const destination = pages.get(target);
      requireThat(destination && (kind !== 'src' || destination.asset), `Outside the selected inputs: ${page.source} → ${url}`);
      if (kind === 'href') page.links.add(destination.source);
      if (fragment) pending.push({ from: page.source, destination, fragment });
      child.attrSet(kind, kind === 'src'
        ? `data:image/${destination.type};base64,${destination.asset.toString('base64')}`
        : relative(page.route, destination.route) + (fragment ? '#' + encodeURIComponent(fragment) : ''));
    }
  }
  page.title ||= page.source;
  page.anchors = headings;
  page.html = md.renderer.render(tokens, md.options, {});
}

export function checkFragments(pending) {
  for (const { from, destination, fragment } of pending) {
    requireThat(destination.anchors?.has(fragment), `Missing fragment: ${from} → ${destination.source}#${fragment}`);
  }
}
