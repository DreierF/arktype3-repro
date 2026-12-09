const LABELS = ['data uptake', 'identifier', 'icon address', 'project card stage', 'source format', 'index style', 'menu'];

/** Dialog sort field author format item. */
export function c0736(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
