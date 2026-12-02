/**
 * Checks if a given value is `null`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is `null`, false otherwise.
 */
export default function isNull(value: unknown): value is null {
	return value === null
}
