export async function run(args) {
  if (args[0] !== 'init') {
    console.error('Usage: balik theme init')
    process.exit(1)
  }
  const { main } = await import('../scripts/theme.js')
  main()
}
