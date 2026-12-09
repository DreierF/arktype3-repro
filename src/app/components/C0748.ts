const LABELS = ['option', 'snapshot index', 'data pattern', 'annotation time baseline', 'report', 'comment content area', 'cover target panel', 'template row', 'dashboard error'];

/** Date area flag pattern token. */
export function c0748(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
