/**
 * Checks if a given value is a `WeakMap`.
 *
 * Uses `instanceof`, so a `WeakMap` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `WeakMap`, false otherwise.
 */
export default function isWeakMap(
	value: unknown,
): value is WeakMap<object, unknown> {
	return value instanceof WeakMap
}
