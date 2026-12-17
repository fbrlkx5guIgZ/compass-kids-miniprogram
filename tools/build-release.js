const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const root = path.resolve(__dirname, '..')
const environment = process.argv[2]
const environments = new Set(['develop', 'trial', 'release'])
if (!environments.has(environment)) {
    throw new Error('Usage: node tools/build-release.js develop|trial|release')
}

const privateConfigPath = path.join(root, 'deployment.config.json')
if (!fs.existsSync(privateConfigPath)) {
    throw new Error('Missing deployment.config.json; copy deployment.config.example.json and fill local values')
}

const deployment = JSON.parse(fs.readFileSync(privateConfigPath, 'utf8'))[environment]
if (!deployment) throw new Error(`Missing deployment configuration for ${environment}`)

for (const key of ['appId', 'apiBase', 'imageBase', 'mediaBase', 'uploadBase']) {
    if (!deployment[key] || /example\.com|^your-|touristappid/.test(deployment[key])) {
        throw new Error(`Fill deployment.config.json ${environment}.${key}`)
    }
}
for (const key of ['apiBase', 'imageBase', 'mediaBase', 'uploadBase']) {
    const url = new URL(deployment[key])
    if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash) {
        throw new Error(`${environment}.${key} must be an HTTPS origin without a path`)
    }
    deployment[key] = deployment[key].replace(/\/$/, '')
}

const outputRoot = path.join(root, '.release')
const output = path.join(outputRoot, environment)
if (path.dirname(output) !== outputRoot) throw new Error('Unsafe output path')
fs.rmSync(output, { recursive: true, force: true })
fs.mkdirSync(output, { recursive: true })

const runtimeEntries = [
    '@babel', 'components', 'package', 'pages', 'static', 'utils',
    'app.js', 'app.json', 'app.wxss', 'config.js', 'project.config.json'
]
for (const entry of runtimeEntries) {
    fs.cpSync(path.join(root, entry), path.join(output, entry), { recursive: true })
}

const replacements = new Map([
    ['https://api.example.com', deployment.apiBase],
    ['https://images.example.com', deployment.imageBase],
    ['https://media.example.com', deployment.mediaBase],
    ['https://uploads.example.com', deployment.uploadBase]
])
const textExtensions = new Set(['.js', '.json', '.wxml', '.wxss'])

function filesUnder(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const fullPath = path.join(directory, entry.name)
        return entry.isDirectory() ? filesUnder(fullPath) : [fullPath]
    })
}

const files = filesUnder(output)
for (const file of files.filter(file => textExtensions.has(path.extname(file)))) {
    let content = fs.readFileSync(file, 'utf8')
    for (const [placeholder, value] of replacements) content = content.split(placeholder).join(value)
    fs.writeFileSync(file, content)
}

const projectPath = path.join(output, 'project.config.json')
const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'))
project.appid = deployment.appId
fs.writeFileSync(projectPath, JSON.stringify(project, null, 4) + '\n')

for (const file of files.filter(file => textExtensions.has(path.extname(file)))) {
    const content = fs.readFileSync(file, 'utf8')
    if (/https?:\/\/[^\s"']*example\.com|touristappid|localhost/.test(content)) {
        throw new Error(`Release placeholder remains in ${path.relative(output, file)}`)
    }
    if (file.endsWith('.json')) JSON.parse(content)
    if (file.endsWith('.js')) {
        const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' })
        if (result.status !== 0) process.exit(result.status || 1)
    }
}

console.log(`Built ${environment} upload tree at ${output}`)
