/**
 * Checks if a given value is a `RegExp`.
 *
 * Uses `instanceof`, so a `RegExp` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `RegExp`, false otherwise.
 */
export default function isRegExp(value: unknown): value is RegExp {
	return value instanceof RegExp
}
