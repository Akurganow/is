// Assertions shared by the CJS and ESM smoke tests of the built package.
const assert = require('node:assert/strict')
const { runInNewContext } = require('node:vm')
const { names, aliases } = require('./expected-exports.cjs')

function checkExports(api) {
	assert.deepEqual(Object.keys(api).sort(), [...names].sort())

	for (const name of names) {
		assert.equal(typeof api[name], 'function', `${name} is a function`)
	}
}

function checkAliases(api) {
	assert.ok(aliases.length > 0, 'src/index.ts declares camel-case aliases')

	for (const [alias, original] of aliases) {
		assert.equal(api[alias], api[original], `${alias} === ${original}`)
	}
}

function checkBehaviour(api) {
	assert.equal(api.isString('a'), true)
	assert.equal(api.isString(new String('a')), false)

	assert.equal(api.isPlainObject({}), true)
	assert.equal(api.isPlainObject(Object.create(null)), true)
	assert.equal(api.isPlainObject(new Map()), false)
	assert.equal(api.isPlainObject([]), false)

	assert.equal(api.isUint8Array(new Uint8Array(1)), true)
	assert.equal(api.isUint8Array(runInNewContext('new Uint8Array(1)')), true)
	assert.equal(api.isUint8Array(new Uint8ClampedArray(1)), false)
	assert.equal(api.isUint8Array(Buffer.alloc(1)), true)

	// biome-ignore lint/suspicious/noSparseArray: the hole is what is being tested
	assert.equal(api.isArrayOf([1, , 2], 'number'), false)
	assert.equal(api.isArrayOf([1, 2], 'number'), true)

	for (const empty of [
		undefined,
		null,
		Number.NaN,
		'',
		{},
		[],
		new Set(),
		new Map(),
	]) {
		assert.equal(api.isEmpty(empty), true, `isEmpty(${String(empty)})`)
	}
	assert.equal(api.isEmpty({ a: 1 }), false)
	assert.equal(api.isEmpty(0), false)

	assert.equal(api.detect(1n), 'bigint')
	assert.equal(api.getTag(new Date()), '[object Date]')
}

module.exports = { checkExports, checkAliases, checkBehaviour }
