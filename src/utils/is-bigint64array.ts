import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is a `BigInt64Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `BigInt64Array`, false otherwise.
 */
export default function isBigint64Array(
	value: unknown,
): value is BigInt64Array {
	return getTypedArrayTag(value) === 'BigInt64Array'
}
