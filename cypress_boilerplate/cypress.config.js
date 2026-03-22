const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
	allowCypressEnv: false,
	reporter: 'spec',
	e2e: {
		baseUrl: process.env.BASE_URL,
		// eslint-disable-next-line no-unused-vars
		setupNodeEvents(on, config) {},
	},
});
