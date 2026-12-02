// Bundler consumer (moduleResolution bundler): resolves the `import` condition.
import {
	detect,
	isArrayOf,
	isEmpty,
	isPlainObject,
	isString,
	isUint8Array,
	type isUint8array,
} from '@plq/is'

// @ts-expect-error not an export of the package
import { isNotAnExport } from '@plq/is'

void isNotAnExport

// The named imports must resolve to the built declarations with real types:
// if they resolved to `any`, the @ts-expect-error lines below would be unused
// and tsc would fail.
const value: unknown = Math.random() > 0.5 ? 'a' : new Uint8Array(1)

if (isString(value)) {
	const text: string = value
	// @ts-expect-error a string is not a number
	const wrong: number = value
	void text
	void wrong
}

if (isUint8Array(value)) {
	const bytes: Uint8Array = value
	void bytes
}

if (isPlainObject<number>(value)) {
	const record: Record<string | number | symbol, number> = value
	void record
}

const sameFunction: typeof isUint8array = isUint8Array
const kind: string = detect(value)
const ofNumbers: boolean = isArrayOf([1, 2], 'number')
const empty: boolean = isEmpty(value)

// @ts-expect-error isString takes exactly one argument
isString()

void sameFunction
void kind
void ofNumbers
void empty
