/**
 * Checks if a given value is a `bigint` primitive.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a bigint, false otherwise.
 */
export default function isBigInt(value: unknown): value is bigint {
	return typeof value === 'bigint'
}
