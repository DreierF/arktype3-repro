const LABELS = ['info issue language', 'level hidden title', 'progress', 'list directory cache', 'field'];

/** Branch release report filter action count editor option. */
export function c2956(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
