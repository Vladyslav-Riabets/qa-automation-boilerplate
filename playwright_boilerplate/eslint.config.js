import { defineConfig } from 'eslint/config';
import js from '@eslint/js';

export default defineConfig([
	{
		ignores: [
			'playwright-report/**',
			'test-results/**',
			'node_modules/**',
			'.git/**',
		],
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
			},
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
