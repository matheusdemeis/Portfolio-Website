import { build } from 'vite';

// Verify the installed browser stack together without shipping or mounting a scene.
await build({
  configFile: false,
  logLevel: 'warn',
  build: {
    write: false,
    minify: false,
    lib: { entry: 'tests/stack-compatibility.tsx', formats: ['es'], fileName: 'stack-check' },
  },
});
console.log('3D stack imports and browser bundling verified; no scene or mechanics mounted.');
