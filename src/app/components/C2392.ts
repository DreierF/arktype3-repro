const LABELS = ['filter data level', 'branch size task', 'channel state', 'detail element cache', 'cache menu layout', 'tree', 'area identifier percent', 'diff'];

/** Period spark count step label card action title owner. */
export function c2392(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
