const LABELS = ['location change content', 'connector detail tag', 'clock version check', 'tree', 'dashboard session review', 'card language format', 'diff', 'menu', 'card'];

/** Result clock error. */
export function c1307(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 10 ? 'header' : 'style';
	return label + result;
}
