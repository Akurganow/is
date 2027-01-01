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

import isFunctionSubpath from '@plq/is/is-function'
import detectSubpath from '@plq/is/detect'
// @ts-expect-error internal helpers are not exported
import hasConstructorNamed from '@plq/is/has-constructor-named'

void hasConstructorNamed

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

if (isPlainObject(value)) {
	const record: Record<PropertyKey, unknown> = value
	void record
}

// @ts-expect-error isPlainObject takes no type parameters
if (isPlainObject<number>(value)) {
	void value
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

if (isFunctionSubpath(value)) {
	const fnName: string = value.name
	void fnName
}
// @ts-expect-error detect returns a string
const wrongKind: number = detectSubpath(value)
void wrongKind
