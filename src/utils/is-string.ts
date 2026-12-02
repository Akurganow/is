/**
 * Checks if a given value is a `string` primitive.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a string, false otherwise.
 */
export default function isString(value: unknown): value is string {
	return typeof value === 'string'
}
