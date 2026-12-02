import { isArrayOfSame } from '../src'

// jest tests for isArrayOfSame
describe('isArrayOfSame', () => {
	test('returns false for an empty array', () => {
		expect(isArrayOfSame([])).toBe(false)
	})
	test('returns true for a single-element array', () => {
		expect(isArrayOfSame(['a'])).toBe(true)
	})
	test('returns true for an array of strings', () => {
		expect(isArrayOfSame(['a', 'b', 'c'])).toBe(true)
	})
	test('returns true for an array of numbers', () => {
		expect(isArrayOfSame([1, 2, 3])).toBe(true)
	})
	test('returns true for an array of booleans', () => {
		expect(isArrayOfSame([true, false, true])).toBe(true)
	})
	test('returns true for an array of functions', () => {
		expect(isArrayOfSame([() => {}, () => {}])).toBe(true)
	})
	test('returns true for an array of objects', () => {
		expect(isArrayOfSame([{ a: 1 }, { b: 2 }])).toBe(true)
	})
	test('returns true for an array of arrays', () => {
		expect(isArrayOfSame([[1], [2]])).toBe(true)
	})
	test('returns true for an array of symbols', () => {
		expect(isArrayOfSame([Symbol(), Symbol()])).toBe(true)
	})
	test('returns true for an array of bigints', () => {
		expect(isArrayOfSame([BigInt(1), BigInt(2)])).toBe(true)
	})
	test('returns true for an array of regexps', () => {
		expect(isArrayOfSame([/a/, /b/])).toBe(true)
	})
	test('returns true for an array of dates', () => {
		expect(isArrayOfSame([new Date(), new Date()])).toBe(true)
	})
	test('returns true for an array of errors', () => {
		expect(isArrayOfSame([new Error(), new Error()])).toBe(true)
	})
	test('returns true for an array of promises', () => {
		expect(isArrayOfSame([Promise.resolve(), Promise.resolve()])).toBe(true)
	})
	test('returns true for an array of nulls', () => {
		expect(isArrayOfSame([null, null])).toBe(true)
	})
	test('returns true for an array of undefineds', () => {
		expect(isArrayOfSame([undefined, undefined])).toBe(true)
	})
	test('returns false for an array of mixed types', () => {
		expect(isArrayOfSame([1, 'a', true])).toBe(false)
	})
	test('returns false for an array of numbers and strings', () => {
		expect(isArrayOfSame([1, 'a'])).toBe(false)
	})
	test('returns false for an array of functions with different detected types', () => {
		expect(isArrayOfSame([() => {}, async () => {}])).toBe(false)
	})
	test('returns false for an array of plain objects and class instances', () => {
		expect(isArrayOfSame([{}, new Date()])).toBe(false)
	})
	test('returns false for non-array input without throwing', () => {
		expect(() => isArrayOfSame('abc')).not.toThrow()
		expect(isArrayOfSame('abc')).toBe(false)
		expect(isArrayOfSame(null)).toBe(false)
		expect(isArrayOfSame(undefined)).toBe(false)
		expect(isArrayOfSame({})).toBe(false)
	})
	test('returns false for a typed array (only true arrays are accepted)', () => {
		expect(isArrayOfSame(new Uint8Array(2))).toBe(false)
	})
	test('treats holes in sparse arrays as undefined', () => {
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOfSame([1, , 2])).toBe(false)
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOfSame([, ,])).toBe(true)
		// biome-ignore lint/suspicious/noSparseArray: holes are the case under test
		expect(isArrayOfSame([undefined, ,])).toBe(true)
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
		expect(isArrayOfSame(values)).toBe(true)
		expect(appended).toBe(1)
	})
})
