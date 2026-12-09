const LABELS = ['log baseline', 'snapshot compare', 'role dashboard', 'filter height template', 'info bundle query', 'figure item', 'created meter', 'import origin'];

/** Property list summary row setting summary dependency preview. */
export function c0948(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
