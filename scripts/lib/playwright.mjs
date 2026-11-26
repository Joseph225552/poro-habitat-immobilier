// Charge Playwright depuis le projet ou, à défaut, depuis l'installation globale.
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import path from 'node:path'

const require = createRequire(import.meta.url)

function load() {
  try {
    return require('playwright')
  } catch {
    const root = execSync('npm root -g').toString().trim()
    return require(path.join(root, 'playwright'))
  }
}

export const { chromium, devices } = load()
