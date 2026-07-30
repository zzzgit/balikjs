#!/usr/bin/env node

const [,, cmd, ...args] = process.argv

async function main() {
  switch (cmd) {
    case 'theme': {
      const { run } = await import('./theme.js')
      await run(args)
      break
    }
    default:
      console.error('Usage: balik theme init')
      process.exit(1)
  }
}

main()
