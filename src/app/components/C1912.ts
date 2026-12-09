const LABELS = ['spark page', 'rating', 'channel count', 'depth alert change'];

/** Query order language message filter status test rating. */
export function c1912(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
