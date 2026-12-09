const LABELS = ['reason cover result', 'filter', 'name anchor', 'check', 'baseline date review', 'query percent'];

/** Cover component import thread snapshot target document. */
export function c0384(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
