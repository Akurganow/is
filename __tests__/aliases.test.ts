import * as is from '../src'

// Each camel-case alias must be the very same function object as the
// original export, so the two names can be mixed freely.
const aliases = [
	['isArrayBuffer', 'isArraybuffer'],
	['isBigInt', 'isBigint'],
	['isBigInt64Array', 'isBigint64array'],
	['isBigUint64Array', 'isBiguint64array'],
	['isFloat32Array', 'isFloat32array'],
	['isFloat64Array', 'isFloat64array'],
	['isInt8Array', 'isInt8array'],
	['isInt16Array', 'isInt16array'],
	['isInt32Array', 'isInt32array'],
	['isUint8Array', 'isUint8array'],
	['isUint8ClampedArray', 'isUint8clampedarray'],
	['isUint16Array', 'isUint16array'],
	['isUint32Array', 'isUint32array'],
	['isRegExp', 'isRegexp'],
	['isWeakMap', 'isWeakmap'],
	['isWeakSet', 'isWeakset'],
] as const

describe('camel-case aliases', () => {
	test.each(aliases)('%s is the same function as %s', (alias, original) => {
		const exports = is as Record<string, unknown>

		expect(typeof exports[alias]).toBe('function')
		expect(exports[alias]).toBe(exports[original])
	})

	test('the package exposes 52 original exports plus every alias', () => {
		expect(Object.keys(is)).toHaveLength(52 + aliases.length)
	})

	test('isNan is not added next to isNaN', () => {
		expect('isNan' in is).toBe(false)
		expect(typeof is.isNaN).toBe('function')
	})
})
