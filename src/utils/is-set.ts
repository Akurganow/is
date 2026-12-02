/**
 * Checks if a given value is a `Set`.
 *
 * Uses `instanceof`, so a `Set` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Set`, false otherwise.
 */
export default function isSet(value: unknown): value is Set<unknown> {
	return value instanceof Set
}
