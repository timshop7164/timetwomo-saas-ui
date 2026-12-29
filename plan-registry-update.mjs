// Splits a Pages Registry update in two, so installs keep working while old files are still cached.
//   node scripts/plan-registry-update.mjs <next-registry> <additions-output> [current-registry folder or URL]
// 1. Publish <additions-output> first: only files the public Registry does not have yet.
// 2. After the cache time (10 minutes on GitHub Pages) publish <next-registry> completely.
// The very first publish has nothing to compare with: use the workflow stage "first" instead.
// Read-only towards the public Registry.
import assert from 'node:assert/strict'
import { copyFile, mkdir, readdir, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const depName = url => /\/r\/([a-z][a-z0-9-]*)\.json$/.exec(url)?.[1]

// current and next: Map of item name to its registryDependencies
export function planRegistryUpdate(current, next) {
  const removed = [...current.keys()].filter(name => !next.has(name))
  assert(!removed.length, 'The update removes public items: ' + removed.join(', '))
  const added = [...next.keys()].filter(name => !current.has(name))
  const available = new Set([...current.keys(), ...added])
  const needsFirst = []
  for (const [item, dependencies] of [...current, ...next]) for (const url of dependencies) {
    const name = depName(url)
    assert(name && available.has(name), `${item} needs ${url}, which is in neither version`)
    if (!current.has(name) && !added.includes(item)) needsFirst.push(`${item} -> ${name}`)
  }
  return { added, needsFirst }
}
const index = items => new Map(items.map(item => [item.name, item.registryDependencies ?? []]))

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [nextPath, outputPath, source = 'https://timshop7164.github.io/timetwomo-saas-ui'] = process.argv.slice(2)
  if (!nextPath || !outputPath) throw Error('Usage: node scripts/plan-registry-update.mjs <next-registry> <additions-output> [current-registry]')
  const read = async () => {
    if (!/^https?:/.test(source)) return readFile(resolve(source, 'r/registry.json'), 'utf8')
    const response = await fetch(source + '/r/registry.json', { signal: AbortSignal.timeout(20_000), cache: 'no-store' })
    assert(response.ok, `${source}: HTTP ${response.status}`)
    return response.text()
  }
  const next = resolve(nextPath), output = resolve(outputPath)
  assert(!(await readdir(output).catch(() => [])).length, 'The output folder is not empty')
  const plan = planRegistryUpdate(index(JSON.parse(await read()).items), index(JSON.parse(await readFile(resolve(next, 'r/registry.json'), 'utf8')).items))
  for (const name of plan.added) for (const file of [`r/${name}.json`, `r/bundles/${name}.json`, `guide/registry/${name}.html`, `guide/registry/${name}.md`]) {
    await mkdir(dirname(resolve(output, file)), { recursive: true })
    await copyFile(resolve(next, file), resolve(output, file))
  }
  console.log(JSON.stringify({ publishFirst: plan.added, waitingItems: new Set(plan.needsFirst.map(x => x.split(' ')[0])).size }))
}
