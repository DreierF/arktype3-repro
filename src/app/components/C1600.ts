const LABELS = ['role exterior entry', 'style asset column', 'marker exterior count', 'rule report marker', 'identifier test', 'issue', 'filter', 'history update'];

/** Data label uptake token update parent caption location. */
export function c1600(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
