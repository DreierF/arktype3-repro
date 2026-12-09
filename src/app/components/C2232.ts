const LABELS = ['role field change', 'field', 'key caption', 'period', 'expand position row', 'list', 'project'];

/** Tag caption detail area item. */
export function c2232(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
