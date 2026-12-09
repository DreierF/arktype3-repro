const LABELS = ['column', 'property', 'import', 'change', 'element', 'preview version target'];

/** Type document row user party check tree state. */
export function c2300(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
