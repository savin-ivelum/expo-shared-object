// Reexport the native module. On web, it will be resolved to FooModule.web.ts
// and on native platforms to FooModule.ts
export { default } from './src/FooModule';
export { default as FooView } from './src/FooView';
export * from  './src/Foo.types';
