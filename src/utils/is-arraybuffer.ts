/**
 * Checks if a given value is an `ArrayBuffer`.
 *
 * Uses `instanceof`, so an `ArrayBuffer` created in another realm (e.g. a `node:vm`
 * context or an iframe) is not recognized.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an `ArrayBuffer`, false otherwise.
 */
export default function isArrayBuffer(value: unknown): value is ArrayBuffer {
	return value instanceof ArrayBuffer
}
