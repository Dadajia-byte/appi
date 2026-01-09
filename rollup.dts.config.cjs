const dts = require('rollup-plugin-dts').default;

module.exports = {
  input: 'src/index.ts',
  output: [{ file: 'dist/index.d.ts', format: 'es' }],
  plugins: [dts()],
};
