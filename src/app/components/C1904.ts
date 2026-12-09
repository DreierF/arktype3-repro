const LABELS = ['row identifier error', 'meter', 'connector method', 'uptake', 'test project'];

/** Hidden text user default dependency thread user anchor report. */
export function c1904(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
