import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is a `BigUint64Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `BigUint64Array`, false otherwise.
 */
export default function isBigUint64Array(
	value: unknown,
): value is BigUint64Array {
	return getTypedArrayTag(value) === 'BigUint64Array'
}
