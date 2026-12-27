const data = Object.create({ inherited: 'prototype' });
data.own = 'own';
data.explicit = 'shadowed';
Object.defineProperty(data, 'hidden', { value: 'hidden' });
Object.defineProperty(data, 'getter', {
	enumerable: true,
	get() { return this.hidden; }
});
data.Constructor = class {};

export default data;
export const explicit = 'explicit';
export function update() {
	data.own = 'updated';
	data.added = 'new';
}
