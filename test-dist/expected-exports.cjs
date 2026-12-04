// Reads the public export list from src/index.ts, so the smoke tests check
// the built package against the source of truth instead of a copied list.
// Needs only node builtins: these files run on Node 18 without installing
// devDependencies.
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const source = readFileSync(join(__dirname, '..', 'src', 'index.ts'), 'utf8')
const block = source.match(/^export \{([^}]*)\}/m)

if (!block) throw new Error('No `export { ... }` block found in src/index.ts')

const names = []
const aliases = []

for (const line of block[1].split('\n')) {
	const entry = line
		.replace(/\/\/.*$/, '')
		.trim()
		.replace(/,$/, '')

	if (entry === '') continue

	const match = entry.match(/^(\w+)(?:\s+as\s+(\w+))?$/)

	if (!match)
		throw new Error(`Unexpected export entry in src/index.ts: ${entry}`)

	const [, original, alias] = match

	if (alias) aliases.push([alias, original])
	names.push(alias ?? original)
}

// Every ./utils module that src/index.ts imports is public as
// `@plq/is/<name>` through `exports` in package.json; the rest stay internal.
const subpaths = [...source.matchAll(/from '\.\/utils\/([\w-]+)\.js'/g)].map(
	(m) => m[1],
)

if (subpaths.length === 0)
	throw new Error('No `./utils/<name>.js` imports found in src/index.ts')

module.exports = { names, aliases, subpaths }
