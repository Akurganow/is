/**
 * Checks if a given value is a `DataView`.
 *
 * Uses `instanceof`, so a `DataView` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `DataView`, false otherwise.
 */
export default function isDataView(value: unknown): value is DataView {
	return value instanceof DataView
}
