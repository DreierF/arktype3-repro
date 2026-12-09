const LABELS = ['issue', 'marker menu', 'method change flag', 'query', 'location', 'rule trend index', 'step', 'tag account language', 'level', 'uptake link', 'file tooltip order', 'summary key progress'];

/** Caption channel type. */
export function c1867(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'target' : 'depth';
	return label + result;
}
