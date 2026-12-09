const LABELS = ['template', 'mode', 'asset template model', 'folder summary node', 'stage'];

/** Card type sort. */
export function c1956(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
