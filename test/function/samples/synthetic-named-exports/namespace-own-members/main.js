import * as namespace from './dep.js';
import * as forwarded from './forward.js';

const alias = namespace;
const { inherited } = namespace;
function readOwn(_getSyntheticNamespace) {
	return [namespace.own, _getSyntheticNamespace];
}
assert.deepStrictEqual(readOwn('local'), ['own', 'local']);
assert.strictEqual(namespace.inherited, undefined);
assert.strictEqual(namespace.inherited, inherited);
assert.strictEqual(alias.inherited, inherited);
assert.strictEqual(namespace.hidden, undefined);
assert.strictEqual(namespace.getter, 'hidden');
assert.ok(new namespace.Constructor() instanceof namespace.Constructor);
assert.strictEqual(namespace.own, 'own');
assert.strictEqual(namespace.explicit, 'explicit');
assert.strictEqual(namespace.default.inherited, 'prototype');
assert.strictEqual(forwarded.inherited, undefined);
assert.strictEqual(forwarded.own, 'own');
assert.strictEqual(forwarded.renamed, 'own');
assert.strictEqual(forwarded.preferred, 'regular');
namespace.update();
assert.strictEqual(namespace.added, 'new');
assert.strictEqual(forwarded.renamed, 'updated');
assert.strictEqual(forwarded.own, 'updated');
