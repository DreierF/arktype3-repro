const LABELS = ['request page text', 'profile', 'uptake result', 'setting'];

/** Percent created data source score unit depth content. */
export function c2076(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
