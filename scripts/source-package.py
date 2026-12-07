"""Package public website sources using an allowlist, including manifest-listed posts only."""
import json
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZIP_DEFLATED


ROOT_FILES = (
    'package.json', 'README.md', 'ASSETS.md', 'PUBLICATION-SOURCES.md',
    '.gitignore', '.github/workflows/deploy-pages.yml', 'docs/MAINTENANCE.md',
    'content/posts.json', 'content/assets.json', 'content/updates.json', 'public/favicon.svg',
)
PUBLIC_TREES = {
    'src': {'.js', '.css'},
    'scripts': {'.mjs', '.py'},
    'public/assets': {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.woff2'},
}


def checked_file(root, relative):
    """Reject paths escaping the package and symlinks, even through a directory."""
    path = PurePosixPath(relative)
    if path.is_absolute() or '..' in path.parts or '\\' in relative:
        raise ValueError(f'Unsafe public source path: {relative}')
    candidate = root.joinpath(*path.parts)
    current = candidate
    while current != root:
        if current.is_symlink():
            raise ValueError(f'Symlinks are not public source files: {relative}')
        current = current.parent
    candidate.resolve().relative_to(root.resolve())
    if not candidate.is_file():
        raise ValueError(f'Missing public source file: {relative}')
    return candidate


def public_files(root):
    """Do not recursively package content/, docs/, local reports or Git history."""
    paths = {name for name in ROOT_FILES if (root / name).exists()}
    paths.add('src/vendor/marked-LICENSE.md')
    for directory, extensions in PUBLIC_TREES.items():
        for item in (root / directory).rglob('*'):
            relative = item.relative_to(root)
            if any(part.startswith('.') or part == '__pycache__' for part in relative.parts):
                continue
            if item.suffix.lower() in extensions and item.is_file():
                paths.add(relative.as_posix())
    manifest = json.loads(checked_file(root, 'content/posts.json').read_text())
    for post in manifest:
        for entry in [post, *post.get('translations', {}).values()]:
            path = PurePosixPath(entry['file'])
            if not path.parts or path.parts[0] != 'posts' or path.suffix != '.md':
                raise ValueError('Article sources must be Markdown under content/posts/')
            paths.add('content/' + path.as_posix())
    return [checked_file(root, relative) for relative in sorted(paths)]


def create_package(root, target):
    files = public_files(root)  # Validate everything before writing the ZIP.
    target.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(target, 'w', ZIP_DEFLATED) as bundle:
        for item in files:
            bundle.write(item, 'kernel-portfolio/' + item.relative_to(root).as_posix())


if __name__ == '__main__':
    root = Path(__file__).resolve().parent.parent
    target = root / 'dist' / 'kernel-source.zip'
    create_package(root, target)
    print(f'Public source bundle: {target} ({target.stat().st_size:,} bytes)')
