const LABELS = ['state', 'page', 'period element session', 'width scope'];

/** Flag location check node disabled label rating. */
export function c2472(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
