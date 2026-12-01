// GitHub project sites live below the repository name. Use '' for a custom
// domain served at its root. Keep content and generated files site-relative.
export const basePath = '/profile';

export function stripBasePath(path) {
  if (basePath && (path === basePath || path.startsWith(basePath + '/'))) {
    return path.slice(basePath.length) || '/';
  }
  return path;
}

export function sitePath(path) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return basePath + stripBasePath(path);
}
