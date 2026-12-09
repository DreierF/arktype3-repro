const LABELS = ['editor update', 'label', 'time text', 'row file event', 'summary score', 'method', 'type'];

/** Severity action size. */
export function c0260(input: string): string {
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
