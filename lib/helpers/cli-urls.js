'use strict';

const globby = require('globby');
const protocolify = require('protocolify');

// CLI arguments can be URLs or local paths and glob patterns.
// Glob expansion only makes sense for local paths: a URL such as
// "https://example.com/about/" is a directory-only glob pattern,
// so it matches nothing and used to be dropped silently. Keep
// URL-like arguments as they are, expand everything else as a
// glob, and keep arguments that match nothing (for example a
// bare domain with a trailing slash) instead of dropping them.
module.exports = function cliUrls(args) {
	return args.flatMap(arg => {
		if (/^[a-z][a-z0-9+.-]*:\/\//i.test(arg)) {
			return [arg];
		}
		const matches = globby.sync([arg], {
			// Ensure not-found paths (like "google.com"), are returned
			nonull: true
		});
		return matches.length > 0 ? matches : [arg];
	}).map(protocolify);
};
