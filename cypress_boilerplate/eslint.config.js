import { defineConfig } from 'eslint/config';
import js from '@eslint/js';

export default defineConfig([
	{
		ignores: [
			'cypress/screenshots/**',
			'cypress/videos/**',
			'node_modules/**',
			'.git/**'
		]
	},
	{
		files: ['**/*.js'],
		languageOptions: {
			globals: {
				process: 'readonly',
				Buffer: 'readonly',
				global: 'readonly',
				__dirname: 'readonly',
				__filename: 'readonly',
				require: 'readonly',
				module: 'readonly',
				exports: 'readonly',
				describe: 'readonly',
				it: 'readonly',
				cy: 'readonly',
				before: 'readonly',
				after: 'readonly',
				beforeEach: 'readonly',
				afterEach: 'readonly',
				expect: 'readonly',
			}
		},
		plugins: {
			js,
		},
		extends: ['js/recommended'],
		rules: {
			'no-unused-vars': 'warn',
			'no-undef': 'warn',
		},
	},
]);
