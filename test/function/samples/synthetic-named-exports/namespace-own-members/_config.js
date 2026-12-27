module.exports = defineTest({
	description: 'reads only enumerable own properties from synthetic namespaces',
	options: {
		plugins: [
			{
				name: 'synthetic-named-exports',
				transform(code, id) {
					if (id.endsWith('dep.js')) return { syntheticNamedExports: true };
				}
			}
		]
	}
});
