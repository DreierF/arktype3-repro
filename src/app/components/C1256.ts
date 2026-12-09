const LABELS = ['stage', 'page marker', 'context description', 'snapshot', 'meter', 'menu', 'export unit import', 'name option account'];

/** Title result cover. */
export function c1256(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
