const LABELS = ['state', 'hidden', 'layout', 'style dependency height', 'style list', 'preview label content', 'default party', 'text document', 'health'];

/** Trend context plugin detail. */
export function c2372(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
