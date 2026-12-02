/**
 * Checks if a given value is an `Error` (including subclasses such as `TypeError`).
 *
 * Uses `instanceof`, so an `Error` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an `Error`, false otherwise.
 */
export default function isError(value: unknown): value is Error {
	return value instanceof Error
}
