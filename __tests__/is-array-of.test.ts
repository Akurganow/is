import { isArrayOf } from '../src'

describe('isArrayOf', () => {
	test('returns false for an empty array', () => {
		expect(isArrayOf([], 'array')).toBe(false)
	})
	test('returns true for an array of strings', () => {
		expect(isArrayOf(['a', 'b', 'c'], 'string')).toBe(true)
	})
	test('returns true for an array of numbers', () => {
		expect(isArrayOf([1, 2, 3], 'number')).toBe(true)
	})
	test('returns true for an array of booleans', () => {
		expect(isArrayOf([true, false, true], 'boolean')).toBe(true)
	})
	test('returns true for an array of functions', () => {
		expect(isArrayOf([() => {}, () => {}], 'function')).toBe(true)
	})
	test('returns true for an array of objects', () => {
		expect(isArrayOf([{ a: 1 }, { b: 2 }], 'object')).toBe(true)
	})
	test('returns true for an array of arrays', () => {
		expect(isArrayOf([[1], [2]], 'array')).toBe(true)
	})
	test('returns true for an array of symbols', () => {
		expect(isArrayOf([Symbol(), Symbol()], 'symbol')).toBe(true)
	})
	test('returns true for an array of bigints', () => {
		expect(isArrayOf([BigInt(1), BigInt(2)], 'bigint')).toBe(true)
	})
	test('returns true for an array of regexps', () => {
		expect(isArrayOf([/a/, /b/], 'regexp')).toBe(true)
	})
	test('returns true for an array of dates', () => {
		expect(isArrayOf([new Date(), new Date()], 'date')).toBe(true)
	})
	test('returns true for an array of errors', () => {
		expect(isArrayOf([new Error(), new Error()], 'error')).toBe(true)
	})
	test('returns true for an array of promises', () => {
		expect(isArrayOf([Promise.resolve(), Promise.resolve()], 'promise')).toBe(
			true,
		)
	})
	test('returns true for an array of nulls', () => {
		expect(isArrayOf([null, null], 'null')).toBe(true)
	})
	test('returns true for an array of undefineds', () => {
		expect(isArrayOf([undefined, undefined], 'undefined')).toBe(true)
	})
	test('returns false for an array with mixed types', () => {
		expect(isArrayOf(['a', 1], 'string')).toBe(false)
	})
	test('returns false when the type does not match', () => {
		expect(isArrayOf(['a'], 'number')).toBe(false)
	})
	test('returns false for non-array input without throwing', () => {
		expect(() => isArrayOf('abc', 'string')).not.toThrow()
		expect(isArrayOf('abc', 'string')).toBe(false)
		expect(isArrayOf(null, 'null')).toBe(false)
		expect(isArrayOf(undefined, 'undefined')).toBe(false)
		expect(isArrayOf({}, 'object')).toBe(false)
	})
	test('returns false for a typed array (only true arrays are accepted)', () => {
		expect(isArrayOf(new Int8Array(2), 'number')).toBe(false)
	})
	test('treats holes in sparse arrays as undefined', () => {
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOf([1, , 2], 'number')).toBe(false)
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOf([, ,], 'number')).toBe(false)
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOf([, ,], 'undefined')).toBe(true)
		expect(isArrayOf(new Array(3), 'undefined')).toBe(true)
	})
	test('does not visit elements appended while it runs', () => {
		const values: number[] = [1, 1]
		let appended = 0
		const grow = (): number => {
			if (appended < 100) {
				appended++
				Object.defineProperty(values, values.length, {
					configurable: true,
					enumerable: true,
					get: grow,
				})
			}
			return 1
		}
		Object.defineProperty(values, 1, { get: grow })
		expect(isArrayOf(values, 'number')).toBe(true)
		expect(appended).toBe(1)
	})
})
