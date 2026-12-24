import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { join, posix } from 'node:path';

export function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export function filePath(path) {
  const parts = typeof path === 'string' && path.split('/');
  requireThat(parts && parts.every(part =>
    /^[\p{L}\p{N}_.-][\p{L}\p{M}\p{N}_. -]*$/u.test(part) &&
    part !== '.' && part !== '..' && part.toLowerCase() !== '.git') &&
    !parts.at(-1).startsWith('.'), `Invalid project path: ${path}`);
  return path;
}

export function reference(from, value) {
  const [path, fragment, extra] = decodeURIComponent(value).split('#');
  requireThat(extra === undefined && !/^[/:]|[:?\\]/.test(path), `Outside the selected inputs: ${from} → ${value}`);
  const target = path ? posix.normalize(posix.join(posix.dirname(from), path)) : from;
  requireThat(target !== '..' && !target.startsWith('../'), `Outside the selected inputs: ${from} → ${value}`);
  return { target: filePath(target), fragment };
}

export function projectInputs(root, manifest, draft, revision) {
  const project = realpathSync(root);
  const git = (...args) => execFileSync('git', ['-C', project, ...args], {
    maxBuffer: 20 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
  requireThat(realpathSync(git('rev-parse', '--show-toplevel').toString().trim()) === project,
    'Use the Git checkout root as the project directory');
  let commit;
  try {
    commit = git('rev-parse', '--verify', '--end-of-options', `${revision ?? 'HEAD'}^{commit}`).toString().trim();
  } catch (error) {
    if (!draft) throw error;
    git('symbolic-ref', '--quiet', 'HEAD');
    commit = 'unborn';
  }
  const files = new Map();
  function read(path) {
    filePath(path);
    if (files.has(path)) return files.get(path);
    let bytes;
    if (draft) {
      const local = join(project, path);
      const info = lstatSync(local);
      requireThat(realpathSync(local) === local && info.isFile(), `Expected a regular file: ${path}`);
      requireThat(info.size <= 20 * 1024 * 1024, `Input exceeds 20 MiB: ${path}`);
      bytes = readFileSync(local);
    } else {
      const entry = git('--literal-pathspecs', 'ls-tree', commit, '--', path).toString();
      requireThat(/^100(?:644|755) blob /.test(entry), `Expected a regular file at ${commit}: ${path}`);
      bytes = git('show', `${commit}:${path}`);
    }
    files.set(path, bytes);
    return bytes;
  }
  const config = JSON.parse(read(manifest));
  return { config, commit, read, files };
}
