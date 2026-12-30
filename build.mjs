// Builds admin scripts: npm install, then npm run build (or npm run watch).
// Built files are committed, so sites don't need Node.
import * as esbuild from 'esbuild';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const dir = 'src/assets/admin_assets/js/app/';
const scripts = [ 'main', 'list', 'add', 'login', 'dashboard' ];

// moment loads its locales by name, but esbuild only finds them if the name has an extension
const momentLocales = {
	name: 'moment-locales',
	setup(build) {
		build.onLoad({ filter: /[\\/]deps[\\/]moment\.js$/ }, async (args) => {
			const source = await readFile(args.path, 'utf8');
			const contents = source.replace('require("./locale/"+a)', 'require("./locale/"+a+".js")');
			if (contents === source) throw new Error('moment.js has changed, check how it loads locales');
			return { contents, loader: 'js' };
		});
	}
};

for (const script of scripts) {
	const options = {
		entryPoints: [ dir + 'src/modules/' + script + '.js' ],
		outfile: dir + script + '.js',
		bundle: true,
		format: 'iife',
		globalName: script, // views call e.g. list.init()
		target: 'es2020',
		charset: 'utf8',
		legalComments: 'inline',
		alias: {
			moment:      path.resolve(dir, 'src/deps/moment.js'),
			speakingurl: path.resolve(dir, 'src/deps/speakingurl.min.js'),
			pikaday:     path.resolve(dir, 'src/deps/pikaday/pikaday.js')
		},
		plugins: [ momentLocales ],
		logLevel: 'info'
	};

	if (process.argv.includes('--watch')) await (await esbuild.context(options)).watch();
	else await esbuild.build(options);
}
