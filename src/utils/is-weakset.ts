/**
 * Checks if a given value is a `WeakSet`.
 *
 * Uses `instanceof`, so a `WeakSet` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `WeakSet`, false otherwise.
 */
export default function isWeakSet(value: unknown): value is WeakSet<object> {
	return value instanceof WeakSet
}
