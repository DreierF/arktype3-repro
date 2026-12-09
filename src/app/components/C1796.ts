const LABELS = ['limit location', 'baseline search', 'status tree', 'import position message', 'tag'];

/** Size time toggle view count method. */
export function c1796(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
