import isNull from './is-null.js'

/**
 * Checks if a given value is a thenable, i.e. has a `then` method.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value has a callable `then`, false otherwise.
 */
export default function isPromiseLike(
	value: unknown,
): value is PromiseLike<unknown> {
	return (
		!isNull(value) &&
		typeof (value as PromiseLike<unknown>)?.then === 'function'
	)
}
