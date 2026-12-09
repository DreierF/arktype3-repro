const LABELS = ['source', 'diff context cache', 'file name', 'page history', 'summary', 'rule', 'date', 'baseline'];

/** Severity layout state total added review flag. */
export function c2299(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'party' : 'depth';
	return label + result;
}
