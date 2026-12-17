const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const root = path.resolve(__dirname, '..')
const ignored = new Set(['.git', '.release', 'node_modules'])

function filesUnder(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        if (ignored.has(entry.name)) return []
        const fullPath = path.join(directory, entry.name)
        return entry.isDirectory() ? filesUnder(fullPath) : [fullPath]
    })
}

const files = filesUnder(root)
for (const file of files.filter(file => file.endsWith('.json'))) {
    JSON.parse(fs.readFileSync(file, 'utf8'))
}

for (const file of files.filter(file => file.endsWith('.js'))) {
    const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' })
    if (result.status !== 0) process.exit(result.status || 1)
}

const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'))
const routes = [...(app.pages || [])]
for (const subpackage of app.subpackages || app.subPackages || []) {
    for (const page of subpackage.pages || []) routes.push(path.posix.join(subpackage.root, page))
}

for (const route of routes) {
    const base = path.join(root, ...route.split('/'))
    if (!['.js', '.json', '.wxml', '.wxss'].every(extension => fs.existsSync(base + extension))) {
        throw new Error(`Incomplete page entry: ${route}`)
    }
}

console.log(`Checked ${files.length} files and ${routes.length} page entries`)
