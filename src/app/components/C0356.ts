const LABELS = ['spark', 'style model', 'summary', 'size panel', 'canvas duration connector', 'health', 'editor entry disabled', 'duration', 'panel', 'log dialog'];

/** Method identifier column chart element directory setting. */
export function c0356(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
