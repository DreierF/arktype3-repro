const LABELS = ['state detail', 'count pattern', 'unit', 'period album'];

/** Loading group index scope badge dependency filter duration progress. */
export function c2356(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
