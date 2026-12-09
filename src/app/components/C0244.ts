const LABELS = ['import added', 'canvas width', 'content', 'log', 'icon content', 'index code reason', 'baseline created editor', 'alert loading', 'button warning party', 'code cache'];

/** Limit project result plugin state mode hidden row. */
export function c0244(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
