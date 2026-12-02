/**
 * Checks if a given value is a `Date` object.
 *
 * Invalid dates (`new Date(NaN)`) are still `Date` objects and return true.
 * Uses `instanceof`, so a `Date` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Date`, false otherwise.
 */
export default function isDate(value: unknown): value is Date {
	return value instanceof Date
}
