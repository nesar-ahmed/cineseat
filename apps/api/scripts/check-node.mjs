// Runs before the test suite. Both the API and Vitest support Node 22.12+;
// the floor comes from the ESM-only NestJS 12 packages and the SWC toolchain.
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 12)) {
  console.error(
    `\n✖ CineSeat needs Node 22.12 or newer — this shell runs ${process.version}.\n` +
      '  Switch with `nvm use` (see .nvmrc) or put Node 22.12+ first on your PATH.\n',
  );
  process.exit(1);
}
