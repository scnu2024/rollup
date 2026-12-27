import * as namespace from './dep.js';

assert.strictEqual(namespace.inherited, undefined);
assert.strictEqual(namespace.default, undefined);
assert.strictEqual(namespace.own, 'own');
assert.deepStrictEqual(Object.keys(namespace), ['own']);
