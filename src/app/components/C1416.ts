const LABELS = ['model list', 'active size request', 'log', 'setting header loading', 'preview', 'folder canvas', 'icon field', 'element request field', 'rating page'];

/** Value name depth tooltip note source empty link. */
export function c1416(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
