import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is a `Uint16Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Uint16Array`, false otherwise.
 */
export default function isUint16Array(value: unknown): value is Uint16Array {
	return getTypedArrayTag(value) === 'Uint16Array'
}
