module.exports = defineTest({
	description: 'ignores inherited synthetic properties when live bindings are disabled',
	options: {
		output: { externalLiveBindings: false },
		plugins: [
			{
				name: 'synthetic-named-exports',
				transform(code, id) {
					if (id.endsWith('dep.js')) return { syntheticNamedExports: 'data' };
				}
			}
		]
	}
});
