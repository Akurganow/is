/**
 * Checks if a given value is `undefined`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is `undefined`, false otherwise.
 */
export default function isUndefined(value: unknown): value is undefined {
	return typeof value === 'undefined'
}
