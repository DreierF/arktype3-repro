const LABELS = ['archive header', 'source author', 'action reason', 'thread figure', 'album line', 'collapse sort node', 'child', 'version'];

/** Compare row input summary type module template element message. */
export function c0392(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
