const { spawnSync } = require('node:child_process')

// The two Netlify sites invoke the same root script and publish separate outputs.
const netlifyBuilds = new Map([
  ['66241ece-6efc-4781-aa40-d98ed56f9fc3', 'build-web'],
  ['603b22e4-4fae-4337-ba2e-b57def1ee54c', 'build-studio'],
])

const task = netlifyBuilds.get(process.env.SITE_ID) ?? 'build:all'
const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', task], {
  stdio: 'inherit',
})

if (result.error) throw result.error
process.exitCode = result.status ?? 1
