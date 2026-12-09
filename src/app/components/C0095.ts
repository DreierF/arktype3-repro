const LABELS = ['table directory alert', 'duration expand location', 'dependency order project', 'loading description style', 'category'];

/** Party health depth clock version added. */
export function c0095(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'rule' : 'source';
	return label + result;
}
