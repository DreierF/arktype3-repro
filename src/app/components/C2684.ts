const LABELS = ['area version', 'source date config', 'issue tree', 'branch section spark', 'bundle value import', 'width language', 'source', 'time update size'];

/** Issue language widget key address scope input sort. */
export function c2684(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
