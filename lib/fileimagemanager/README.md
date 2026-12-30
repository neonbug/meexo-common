# File & Image Manager

Copy of https://github.com/radekhulan/fileimagemanager (CC0 1.0), version 1.0.31, commit 012ac06.

* `src` and `lang` are its PHP part. It has no login, so it's only used through `Neonbug\Common\Http\Controllers\FileManagerController`.
* Its built scripts are in `src/assets/admin_assets/js/fileimagemanager` of this package.
* `meexo.patch` contains our changes:
	* settings can be given as an array and routes can be looked up, so that it runs inside Laravel
	* downloads work at any URL and each upload directory remembers its own last folder
	* the login page opens once the user is logged out
	* `Select` in the context menu works with CKEditor 4
	* URLs of files with special characters are encoded
	* copied files are pasted to the opened folder
	* renaming, moving, copying and converting never replaces existing files
	* duplicating can't change a file's extension

## Updating

Building requires Node 20 or newer.

```
git clone -c core.autocrlf=false https://github.com/radekhulan/fileimagemanager
cd fileimagemanager
git checkout <version>
git apply --ignore-whitespace <path to meexo.patch>
npm ci
npm run build
git diff > <path to meexo.patch>
```

Then replace `src` and `lang` in this directory and the built scripts (with contents of `public/assets`).
