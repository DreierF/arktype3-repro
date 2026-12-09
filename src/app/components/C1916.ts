const LABELS = ['panel', 'identifier record build', 'depth', 'compare connector', 'condition check', 'directory column status', 'remark', 'header comment', 'position', 'cache'];

/** Archive collapse parent rating origin date entry data. */
export function c1916(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
