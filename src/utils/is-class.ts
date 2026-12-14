/**
 * Checks if a given value is a class.
 *
 * Reads the source with `Function.prototype.toString`, so a replaced
 * `toString` cannot pretend to be a class and a function with a `null`
 * prototype does not throw. The text check still cannot detect a bound
 * class, a Proxy around a class, or a class compiled to an ES5 function.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a class, false otherwise.
 */
export default function isClass(value: unknown): boolean {
	return (
		typeof value === 'function' &&
		/^\s*class[\s{]/.test(Function.prototype.toString.call(value))
	)
}
