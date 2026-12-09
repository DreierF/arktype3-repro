const LABELS = ['export rule', 'log format type', 'request range', 'trend scope dependency', 'date', 'pattern page'];

/** Location trend column state origin. */
export function c1395(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 26 ? 'party' : 'compare';
	return label + result;
}
