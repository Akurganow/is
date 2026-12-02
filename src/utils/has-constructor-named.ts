/**
 * Checks whether the value's `constructor` is a function with the given name.
 * Internal helper — not exported from the package.
 *
 * @param {unknown} value - The value whose constructor to inspect.
 * @param {string} name - The expected constructor name.
 * @returns {boolean} True if `value.constructor` is a function named `name`.
 */
export default function hasConstructorNamed(
	value: unknown,
	name: string,
): boolean {
	const ctor = (value as { constructor?: unknown }).constructor

	return typeof ctor === 'function' && ctor.name === name
}
