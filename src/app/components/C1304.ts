const LABELS = ['event chart', 'build release title', 'target', 'directory', 'album', 'baseline', 'link', 'reason query rating', 'date exterior', 'path'];

/** Disabled input setting folder plugin target marker. */
export function c1304(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
