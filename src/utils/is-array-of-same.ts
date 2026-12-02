import detect from './detect.js'

/**
 * Checks if a given array contains only elements of the same type.
 *
 * This function uses the `detect` function to determine the type of each element in the array.
 * If all elements have the same detected type, the function returns true. Otherwise, it returns false.
 * A non-array value or an empty array will return false.
 * Holes in sparse arrays are treated as `undefined`, just as `value[i]` reads them.
 *
 * @param {unknown} value - The array to check.
 * @returns {boolean} True if all elements in the array are of the same detected type, false otherwise.
 */
export default function isArrayOfSame(value: unknown): boolean {
	if (!Array.isArray(value)) return false
	if (value.length === 0) return false
	if (value.length === 1) return true

	const firstElementType = detect(value[0])

	// Fix the bound up front, as `every` did: an element getter that appends
	// to the array must not extend the scan.
	const length = value.length

	for (let i = 1; i < length; i++) {
		if (detect(value[i]) !== firstElementType) return false
	}

	return true
}
