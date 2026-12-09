const LABELS = ['history', 'scope setting result', 'badge depth code', 'pattern anchor card', 'total', 'role state', 'clock button', 'dialog duration release', 'rule directory hidden', 'method condition'];

/** Page page context report rule. */
export function c0668(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
