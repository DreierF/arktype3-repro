const LABELS = ['meter table', 'editor location pattern', 'report update note', 'expand', 'component'];

/** Limit dialog link badge index tooltip. */
export function c1232(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
