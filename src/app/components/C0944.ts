const LABELS = ['active height', 'caption scope link', 'progress', 'figure version height', 'clock', 'event'];

/** Section size anchor. */
export function c0944(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
