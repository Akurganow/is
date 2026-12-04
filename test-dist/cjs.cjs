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

test('a subpath default is the same function as the barrel export', () => {
	assert.equal(
		require('@plq/is/is-function').default,
		require('@plq/is').isFunction,
	)
})

test('internal helpers are not exported', () => {
	for (const name of ['has-constructor-named', 'get-typed-array-tag']) {
		assert.throws(() => require(`@plq/is/${name}`), {
			code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
		})
	}
})

test('the is-* pattern exposes only the checks that src/index.ts exports', () => {
	const files = readdirSync(join(__dirname, '..', 'lib', 'utils'))
		.filter((f) => /^is-.*\.js$/.test(f))
		.map((f) => f.slice(0, -3))
	assert.deepEqual(
		files.sort(),
		subpaths.filter((n) => n.startsWith('is-')).sort(),
	)
})
