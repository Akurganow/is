/**
 * Checks if a given value is a `Map`.
 *
 * Uses `instanceof`, so a `Map` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Map`, false otherwise.
 */
export default function isMap(value: unknown): value is Map<unknown, unknown> {
	return value instanceof Map
}
