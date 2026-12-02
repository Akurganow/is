import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is a `Uint8ClampedArray`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Uint8ClampedArray`, false otherwise.
 */
export default function isUint8ClampedArray(
	value: unknown,
): value is Uint8ClampedArray {
	return getTypedArrayTag(value) === 'Uint8ClampedArray'
}
