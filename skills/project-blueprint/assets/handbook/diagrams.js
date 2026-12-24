window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true });
for (const node of document.querySelectorAll('pre.mermaid')) {
  const source = node.textContent;
  window.mermaid.run({ nodes: [node] }).catch(() => {
    node.textContent = source;
    const notice = document.createElement('p');
    notice.setAttribute('role', 'status');
    notice.textContent = 'Diagram could not render. Its source is shown below.';
    node.before(notice);
  });
}
