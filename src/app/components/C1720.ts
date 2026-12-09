const LABELS = ['selection item', 'result', 'figure', 'uptake property key', 'sort diff', 'expand'];

/** View size reason. */
export function c1720(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
