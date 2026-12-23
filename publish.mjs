// Copies the finished site to the top of the repo, where GitHub Pages serves it.
import { cpSync, rmSync, writeFileSync } from 'node:fs'

rmSync('assets', { recursive: true, force: true })
cpSync('dist', '.', { recursive: true })
writeFileSync('.nojekyll', '')
