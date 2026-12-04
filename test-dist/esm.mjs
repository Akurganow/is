// Smoke test of the built ESM entry, loaded through the package's `exports`
// map by name (package self-reference), as a consumer would.
// Run with `npm run test:dist` after `npm run build`.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import * as api from '@plq/is'
import { isArrayBuffer, isArraybuffer, isString } from '@plq/is'
import isFunction from '@plq/is/is-function'
import expected from './expected-exports.cjs'
import shared from './shared.cjs'

const require = createRequire(import.meta.url)
const { subpaths } = expected
const { checkAliases, checkBehaviour, checkExports } = shared

test('ESM exports every name from src/index.ts and nothing else', () => {
	checkExports(api)
})

test('ESM and CJS builds export the same names', () => {
	assert.deepEqual(
		Object.keys(api).sort(),
		Object.keys(require('@plq/is')).sort(),
	)
})

test('import resolves to the ESM build, not the CJS one', () => {
	// The two builds are separate module instances, so the functions differ.
	assert.notEqual(api.isString, require('@plq/is').isString)
})

test('ESM named imports bind to the namespace exports', () => {
	assert.equal(isString, api.isString)
	assert.equal(isArrayBuffer, isArraybuffer)
})

test('ESM camel-case aliases are the original functions', () => {
	checkAliases(api)
})

test('ESM representative behaviour', () => {
	checkBehaviour(api)
})

test('a subpath default import resolves to the ESM file', () => {
	assert.equal(isFunction, api.isFunction)
	assert.notEqual(isFunction, require('@plq/is/is-function').default)
})

test('every subpath imports from the ESM tree', async () => {
	for (const name of subpaths) {
		const mod = await import(`@plq/is/${name}`)
		assert.equal(typeof mod.default, 'function', name)
		assert.notEqual(mod.default, require(`@plq/is/${name}`).default, name)
	}
})

test('internal helpers are not exported to import', async () => {
	await assert.rejects(import('@plq/is/has-constructor-named'), {
		code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
	})
})
