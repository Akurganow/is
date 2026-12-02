/**
 * Checks if a given value is a `boolean` primitive.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is `true` or `false`, false otherwise.
 */
export default function isBoolean(value: unknown): value is boolean {
	return typeof value === 'boolean'
}
