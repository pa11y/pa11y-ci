/* eslint max-len: 'off' */
'use strict';

const assert = require('proclaim');
const cliUrls = require('../../../lib/helpers/cli-urls');

describe('lib/helpers/cli-urls', () => {

	it('keeps URLs with a trailing slash', () => {
		assert.deepEqual(cliUrls([
			'https://example.com/',
			'https://example.com/about/'
		]), [
			'https://example.com/',
			'https://example.com/about/'
		]);
	});

	it('keeps URLs without a trailing slash', () => {
		assert.deepEqual(cliUrls([
			'https://example.com',
			'https://example.com/about'
		]), [
			'https://example.com',
			'https://example.com/about'
		]);
	});

	it('keeps bare domains with a trailing slash', () => {
		const urls = cliUrls(['example.com/about/']);
		assert.strictEqual(urls.length, 1);
		assert.include(urls[0], 'example.com/about/');
	});

	it('still expands local glob patterns', () => {
		const urls = cliUrls(['test/integration/mock/website/html/passing-*.html']);
		assert.strictEqual(urls.length, 2);
	});

	it('keeps the order of mixed URLs and paths', () => {
		const urls = cliUrls([
			'https://example.com/about/',
			'test/integration/mock/website/html/passing-1.html',
			'https://example.com/'
		]);
		assert.strictEqual(urls.length, 3);
		assert.strictEqual(urls[0], 'https://example.com/about/');
		assert.strictEqual(urls[2], 'https://example.com/');
	});

	it('returns an empty array when no arguments are given', () => {
		assert.deepEqual(cliUrls([]), []);
	});

});
