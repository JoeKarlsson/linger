import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The poems are reserved from AI training (DECISIONS.md, 2026-12-16) but stay in search
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('robots.txt keeps AI training crawlers off the site and lets search in', () => {
	const robots = read('robots.txt');
	const training = robots.split(/\n\s*\n/).find((group) => group.includes('User-agent: GPTBot'));
	for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']) {
		assert.match(training, new RegExp(`^User-agent: ${agent}$`, 'm'));
	}
	assert.match(training, /^Disallow: \/$/m);
	assert.doesNotMatch(robots, /User-agent: (Googlebot|OAI-SearchBot|Claude-SearchBot)/);
});

test('every page carries the noai and TDMRep reservation', () => {
	for (const page of ['index.html', 'poem.html', 'about.html']) {
		const html = read(page);
		assert.ok(html.includes('<meta name="robots" content="noai, noimageai">'), page);
		assert.ok(html.includes('<meta name="tdm-reservation" content="1">'), page);
	}
	assert.deepEqual(JSON.parse(read('.well-known/tdmrep.json')), [
		{ location: '/*', 'tdm-reservation': 1 },
	]);
});
