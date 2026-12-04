// Smoke test of the built CommonJS entry, loaded through the package's
// `exports` map by name (package self-reference), as a consumer would.
// Run with `npm run test:dist` after `npm run build`.
const assert = require('node:assert/strict')
const { readdirSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')
const { subpaths } = require('./expected-exports.cjs')
const { checkAliases, checkBehaviour, checkExports } = require('./shared.cjs')

test('require resolves to the built CommonJS entry', () => {
	assert.equal(
		require.resolve('@plq/is'),
		join(__dirname, '..', 'lib', 'index.js'),
	)
})

test('CJS exports every name from src/index.ts and nothing else', () => {
	checkExports(require('@plq/is'))
})

test('CJS camel-case aliases are the original functions', () => {
	checkAliases(require('@plq/is'))
})

test('CJS representative behaviour', () => {
	checkBehaviour(require('@plq/is'))
})

test('every subpath requires to its CommonJS file with a default function', () => {
	for (const name of subpaths) {
		assert.equal(
			require.resolve(`@plq/is/${name}`),
			join(__dirname, '..', 'lib', 'utils', `${name}.js`),
		)
		assert.equal(typeof require(`@plq/is/${name}`).default, 'function', name)
	}
})

test('every subpath default is a function the barrel exports', () => {
	const barrel = Object.values(require('@plq/is'))
	for (const name of subpaths) {
		assert.ok(barrel.includes(require(`@plq/is/${name}`).default), name)
	}
})

// Reads lib/, so run it on a clean build: tsc does not delete the output of
// a removed source file.
test('every lib/utils module outside subpaths is not exported', () => {
	const internal = readdirSync(join(__dirname, '..', 'lib', 'utils'))
		.filter((f) => f.endsWith('.js'))
		.map((f) => f.slice(0, -3))
		.filter((name) => !subpaths.includes(name))
	assert.ok(internal.length > 0, 'lib/utils has internal helpers')
	for (const name of internal) {
		assert.throws(
			() => require(`@plq/is/${name}`),
			{ code: 'ERR_PACKAGE_PATH_NOT_EXPORTED' },
			`${name} is public: "./is-*" in package.json exports every lib/utils/is-*.js. Export it from src/index.ts, or name an internal helper without the is- prefix.`,
		)
	}
})
