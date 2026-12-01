'use strict';

const {defineConfig} = require('eslint/config');

const configPa11y = require('eslint-config-pa11y');

module.exports = defineConfig([
	configPa11y,
	{
		files: ['test/integration/mock/config/esm/*.js'],
		languageOptions: {sourceType: 'module'}
	},
	{
		ignores: [
			'test/integration/mock/config/syntax-errors-js.js'
		]
	}
]);
