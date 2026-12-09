const LABELS = ['meter origin', 'order', 'server width entry', 'caption', 'stage', 'element severity', 'period message archive'];

/** Info language annotation count message badge. */
export function c1995(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'list' : 'update';
	return label + result;
}
