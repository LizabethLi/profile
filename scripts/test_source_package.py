"""Check the public source ZIP's boundary against private files and path escapes."""
import importlib.util
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

spec = importlib.util.spec_from_file_location('source_package', Path(__file__).with_name('source-package.py'))
package = importlib.util.module_from_spec(spec)
spec.loader.exec_module(package)


class SourcePackageTest(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name).resolve()
        self.write('content/posts.json', json.dumps([{
            'file': 'posts/article.md',
            'translations': {'en': {'file': 'posts/en/article.md'}},
        }]))
        self.write('src/vendor/marked-LICENSE.md', 'License')
        self.write('src/content.js', 'export const site = {};')
        self.write('content/updates.json', '{"schema_version": 1, "records": {}}')
        self.write('content/posts/article.md', '# Published article')
        self.write('content/posts/en/article.md', '# Published translation')

    def write(self, name, content):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)

    def test_private_notes_reports_and_archives_are_excluded(self):
        private = [
            '.private/notes.md', 'docs/PROJECT-SHOWCASE-DRAFT.md',
            'content/recovered-assets.json', 'content/publication-sources.json',
            'content/import-report.json', 'content/posts/unlisted-draft.md',
            'content/posts.json.bak', 'profile.bundle', '.env',
            'src/.env', 'src/.private/config.js', 'scripts/__pycache__/draft.py',
            'public/assets/history.bundle', 'public/assets/.private/image.png',
        ]
        for name in private:
            self.write(name, 'PRIVATE TEST SENTINEL')
        target = self.root / 'dist/source.zip'
        package.create_package(self.root, target)
        with ZipFile(target) as bundle:
            names = set(bundle.namelist())
            self.assertIn('kernel-portfolio/content/posts/en/article.md', names)
            self.assertIn('kernel-portfolio/content/updates.json', names)
            for name in private:
                self.assertNotIn('kernel-portfolio/' + name, names)
            for name in names:
                self.assertNotIn(b'PRIVATE TEST SENTINEL', bundle.read(name))

    def test_manifest_cannot_escape_content(self):
        self.write('content/posts.json', json.dumps([{'file': 'posts/../../.private/notes.md'}]))
        with self.assertRaises(ValueError):
            package.public_files(self.root)

    def test_symlinked_article_is_rejected(self):
        article = self.root / 'content/posts/article.md'
        article.unlink()
        article.symlink_to(self.root / 'src/content.js')
        with self.assertRaises(ValueError):
            package.public_files(self.root)

    def test_symlinked_article_directory_is_rejected(self):
        self.write('content/posts.json', json.dumps([{'file': 'posts/linked/notes.md'}]))
        self.write('.private/notes.md', 'Private')
        (self.root / 'content/posts/linked').symlink_to(self.root / '.private', target_is_directory=True)
        with self.assertRaises(ValueError):
            package.public_files(self.root)


if __name__ == '__main__':
    unittest.main()
