// Smoke test of the built CommonJS entry, loaded through the package's
// `exports` map by name (package self-reference), as a consumer would.
// Run with `npm run test:dist` after `npm run build`.
const assert = require('node:assert/strict')
const { join } = require('node:path')
const { test } = require('node:test')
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
