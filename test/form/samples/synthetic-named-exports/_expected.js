function _getSyntheticNamespace(e, k) {
  return e && typeof e !== 'string' && !Array.isArray(e) && Object.prototype.propertyIsEnumerable.call(e, k) ? e : Object.create(null);
}

const d = {
  fn: 42};

console.log(d.fn);
console.log(d.foo);
console.log((_getSyntheticNamespace(d, "some-prop")["some-prop"]));
