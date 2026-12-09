const LABELS = ['dialog task server', 'check', 'export selection setting', 'condition component marker', 'tooltip level count', 'component scope severity', 'condition', 'label title diff', 'template query', 'empty'];

/** Status state asset step page. */
export function c0304(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
