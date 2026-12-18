const fs = require('node:fs'),
  path = require('node:path')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
process.chdir(path.join(__dirname, '..'))
require('../build.cjs')
const compiler = path.join(
  process.env.WINDIR,
  'Microsoft.NET',
  'Framework64',
  'v4.0.30319',
  'csc.exe',
)
const exe = path.resolve('dist/PromptDuet.exe')
execFileSync(
  compiler,
  [
    '/nologo',
    '/target:winexe',
    '/platform:anycpu',
    '/codepage:65001',
    '/optimize+',
    '/reference:System.Windows.Forms.dll',
    '/resource:' + path.resolve('dist/PromptDuet.html') + ',Studio',
    '/out:' + exe,
    path.resolve('desktop/Player.cs'),
  ],
  { stdio: 'inherit' },
)
execFileSync(exe, ['--verify'], { windowsHide: true })
const original = fs.readFileSync('dist/PromptDuet.html')
if (!original.equals(fs.readFileSync('dist/verification/Studio.html')))
  throw Error('Embedded studio mismatch')
const sha = createHash('sha256').update(fs.readFileSync(exe)).digest('hex')
fs.appendFileSync('dist/SHA256SUMS.txt', sha + '  PromptDuet.exe\n')
console.log('Embedded offline studio verified', sha)
