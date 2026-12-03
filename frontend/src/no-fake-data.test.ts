import { describe, expect, it } from 'vitest'

/** The real system shows real data only. Sample data lives in prototype/data.js and must never be imported here. */
const sources = import.meta.glob(['./**/*.ts', './**/*.tsx', '!./**/*.test.ts', '!./**/*.test.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('no sample data in the real system', () => {
  const files = Object.entries(sources)

  it('finds the source files', () => {
    expect(files.length).toBeGreaterThan(5)
  })

  it.each(files)('%s does not import from the prototype or its data', (_file, src) => {
    const imports = src.match(/(?:import|from|require\()\s*['"][^'"]+['"]/g) ?? []
    for (const line of imports) expect(line).not.toMatch(/prototype|data\.js/)
    expect(src).not.toMatch(/window\.DATA/)
  })
})
