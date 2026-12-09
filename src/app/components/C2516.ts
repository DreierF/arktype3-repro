const LABELS = ['mode anchor badge', 'issue compare child', 'config', 'comment detail token', 'party', 'element role', 'compare'];

/** Baseline chart code dialog. */
export function c2516(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
