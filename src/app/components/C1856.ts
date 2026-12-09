const LABELS = ['info review', 'index', 'header model size', 'archive page state', 'flag', 'empty', 'list flag'];

/** Card header cache channel empty baseline. */
export function c1856(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
