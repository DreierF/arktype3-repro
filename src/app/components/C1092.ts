const LABELS = ['file issue', 'history tooltip search', 'summary hidden', 'identifier', 'parent thread editor', 'error', 'position branch thread', 'test query', 'line request period'];

/** Property group stage. */
export function c1092(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
