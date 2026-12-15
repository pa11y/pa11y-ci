'use strict';

const fs = require('fs');
const http = require('http');
const path = require('path');
const {URL} = require('url');

module.exports = startWebsite;

function startWebsite(port, done) {

	const server = http.createServer((request, response) => {

		const urlPath = new URL(request.url, 'http://localhost').pathname;
		const viewPath = path.join(__dirname, 'html', `${urlPath}.html`);

		if (urlPath.includes('.xml')) {
			server.lastSitemapUserAgent = request.headers['user-agent'];
			response.writeHead(200, {
				'Content-Type': 'text/xml'
			});
			return response.end(fs.readFileSync(path.join(__dirname, urlPath), 'utf-8'));
		}

		try {
			const html = fs.readFileSync(viewPath, 'utf-8');
			response.writeHead(200, {
				'Content-Type': 'text/html'
			});
			response.end(html);
		} catch {
			response.writeHead(404);
			response.end('Not found');
		}

	});

	server.listen(port, error => {
		done(error, server);
	});

}
