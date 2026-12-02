/**
 * Checks if a given value is async-iterable, i.e. has a `Symbol.asyncIterator` method.
 *
 * An async generator function itself is not async-iterable; the object it
 * returns when called is.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is async-iterable, false otherwise.
 */
export default function isAsyncIterable(
	value: unknown,
): value is AsyncIterable<unknown> {
	return (
		typeof (value as AsyncIterable<unknown> | null | undefined)?.[
			Symbol.asyncIterator
		] === 'function'
	)
}
