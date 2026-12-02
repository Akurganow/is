/**
 * Checks if a given value is an empty array.
 *
 * The predicate narrows to `T & []`: an `unknown` value becomes `[]`, while a
 * typed array such as `string[]` keeps its own methods (so `push` still
 * accepts strings) and the false branch keeps the original type.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an array with no elements, false otherwise.
 */
export default function isEmptyArray<T>(value: T): value is T & [] {
	return Array.isArray(value) && value.length === 0
}
