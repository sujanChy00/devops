import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

describe('Project configuration', () => {
  it('defines build and lint scripts in package.json', () => {
    const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
    assert.ok(pkg.scripts.build, 'build script should exist')
    assert.ok(pkg.scripts.lint, 'lint script should exist')
    assert.ok(pkg.scripts.test, 'test script should exist')
  })

  it('mounts the React app in index.html', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
    assert.match(html, /id="root"/)
    assert.match(html, /src\/main\.tsx/)
  })
})

describe('App component source', () => {
  const appSource = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')

  it('renders a counter button', () => {
    assert.match(appSource, /className="counter"/)
    assert.match(appSource, /setCount/)
  })

  it('exports App as default', () => {
    assert.match(appSource, /export default App/)
  })
})
