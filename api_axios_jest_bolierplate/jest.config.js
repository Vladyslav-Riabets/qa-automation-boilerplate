export default {
	// Середовище для Node.js
	testEnvironment: 'node',

	// Патерн для пошуку тестових файлів
	testMatch: ['<rootDir>/tests/**/*.test.js'],

	// Timeout для тестів (10 секунд)
	testTimeout: 10000,

	// Детальний вивід
	verbose: true,

	// Coverage налаштування
	collectCoverage: true,
	collectCoverageFrom: [
		'src/**/*.js',
		'!src/**/index.js',
		'!**/node_modules/**',
	],
	coverageDirectory: 'reports/coverage',
	coverageReporters: ['text', 'lcov', 'html'],

	// Репортери
	reporters: [
		'default',
		[
			'jest-html-reporters',
			{
				publicPath: 'reports/html',
				filename: 'report.html',
				expand: true,
				pageTitle: 'API Test Report (Jest)',
				hideIcon: false,
				pageSize: 'A4',
				openReport: false,
				// Вимикаємо детальне логування для уникнення circular structure errors
				includeFailureMsg: true,
				includeSuiteFailure: true,
				// Обмежуємо дані, які серіалізуються
				includeConsoleLog: false,
			},
		],
	],

	// Налаштування для модулів
	moduleFileExtensions: ['js', 'json'],

	// Налаштування для трансформації
	transform: {},

	// Налаштування для середовища
	setupFilesAfterEnv: [],
};
