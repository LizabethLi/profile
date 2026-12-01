"""Create a portable source bundle without Site identity, Git data or credentials."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
target = root / 'dist' / 'kernel-source.zip'
included = ['package.json', 'README.md', 'ASSETS.md', '.gitignore', 'content', 'src', 'public', 'scripts']
with ZipFile(target, 'w', ZIP_DEFLATED) as bundle:
    for entry in included:
        path = root / entry
        paths = sorted(path.rglob('*')) if path.is_dir() else [path]
        for item in paths:
            if item.is_file() and '__pycache__' not in item.parts:
                bundle.write(item, 'kernel-portfolio/' + str(item.relative_to(root)))
print(f'Portable source bundle: {target} ({target.stat().st_size:,} bytes)')
