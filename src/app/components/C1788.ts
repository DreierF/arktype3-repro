const LABELS = ['result option', 'content time mode', 'disabled test', 'key review method', 'duration collapse area', 'expand scope', 'active snapshot total', 'depth album', 'property compare', 'tree config', 'check'];

/** Tree project summary preview value message build baseline. */
export function c1788(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
