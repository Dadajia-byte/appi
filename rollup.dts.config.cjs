const dts = require('rollup-plugin-dts').default;

module.exports = [
  {
    input: 'src/index.ts',
    output: [{ file: 'dist/index.d.ts', format: 'es' }],
    plugins: [dts()],
  },
  {
    input: 'src/mac/index.ts',
    output: [{ file: 'dist/mac.d.ts', format: 'es' }],
    plugins: [dts()],
  },
  {
    input: 'src/win/index.ts',
    output: [{ file: 'dist/win.d.ts', format: 'es' }],
    plugins: [dts()],
  },
];
