import {
	isArrayOf,
	isArrayOfSame,
	isClass,
	isEmptyArray,
	isEmptyObject,
	isEmptyString,
	isPlainObject,
	isPrimitive,
	isPromise,
} from '../src'

// These tests are checked at compile time by `npm run typecheck:tests`:
// the assignments only compile when narrowing works as intended, and each
// `@ts-expect-error` fails the build if a branch narrows when it must not.
// The runtime assertions keep the file meaningful under Jest and `bun test`.

const as = <T>(value: unknown): T => value as T

describe('type predicates', () => {
	test('isEmptyArray narrows to [] and leaves the false branch as-is', () => {
		const list = as<string[]>([])
		const other = as<string[]>(['a'])

		if (isEmptyArray(list)) {
			const empty: [] = list
			expect(empty).toEqual([])
			// A typed array stays mutable with its own element type.
			list.push('x')
			expect(list).toEqual(['x'])
		}

		const anything: unknown = []
		if (isEmptyArray(anything)) {
			const empty: [] = anything
			expect(empty).toEqual([])
		}

		if (!isEmptyArray(other)) {
			// A non-empty string[] is still a string[].
			const stillArray: string[] = other
			expect(stillArray).toEqual(['a'])
			// @ts-expect-error the false branch must not narrow to []
			const empty: [] = other
			expect(empty).toHaveLength(1)
		}

		const mixed = as<number | []>(1)
		if (!isEmptyArray(mixed)) {
			const n: number = mixed
			expect(n).toBe(1)
		}
	})

	test('isPrimitive narrows both branches', () => {
		const values = [as<string | Date>('a'), as<string | Date>(new Date(0))]

		for (const value of values) {
			if (isPrimitive(value)) {
				const s: string = value
				expect(typeof s).toBe('string')
			} else {
				const d: Date = value
				expect(d).toBeInstanceOf(Date)
				// @ts-expect-error a non-primitive is never a string
				const s: string = value
				expect(s).toBeInstanceOf(Date)
			}
		}
	})

	// These checks only accept a subset of their type (a non-empty string is
	// still a string), so a `value is T` predicate would wrongly narrow the
	// false branch. They must keep returning plain `boolean`.
	test('subset checks do not narrow the false branch', () => {
		const str = as<'abc' | 1>('abc')
		if (!isEmptyString(str)) {
			// @ts-expect-error 'abc' must not be excluded from the false branch
			const n: 1 = str
			expect(n).toBe('abc')
		}

		const obj = as<{ a: number } | 1>({ a: 1 })
		if (!isEmptyObject(obj)) {
			// @ts-expect-error a non-empty object must not be excluded
			const n: 1 = obj
			expect(n).toEqual({ a: 1 })
		}

		const arr = as<string[] | 1>(['a'])
		if (!isArrayOf(arr, 'number')) {
			// @ts-expect-error an array of other types must not be excluded
			const n: 1 = arr
			expect(n).toEqual(['a'])
		}
		if (!isArrayOfSame(as<unknown[] | 1>([]))) {
			expect(true).toBe(true)
		}
		const mixedArr = as<unknown[] | 1>([1, 'a'])
		if (!isArrayOfSame(mixedArr)) {
			// @ts-expect-error a mixed array must not be excluded
			const n: 1 = mixedArr
			expect(n).toEqual([1, 'a'])
		}

		const fn = as<(() => void) | 1>(() => {})
		if (!isClass(fn)) {
			// @ts-expect-error a plain function must not be excluded
			const n: 1 = fn
			expect(typeof n).toBe('function')
		}
	})

	test('isPlainObject and isPromise take no unchecked type parameters', () => {
		const obj: unknown = { a: 'str' }
		if (isPlainObject(obj)) {
			const record: Record<PropertyKey, unknown> = obj
			expect(record.a).toBe('str')
		}
		// @ts-expect-error isPlainObject takes no type parameters
		expect(isPlainObject<number>(obj)).toBe(true)

		const promise: unknown = Promise.resolve('ok')
		if (isPromise(promise)) {
			const p: Promise<unknown> = promise
			expect(typeof p.then).toBe('function')
		}
		// @ts-expect-error isPromise takes no type parameters
		expect(isPromise<number>(promise)).toBe(true)
	})
})
