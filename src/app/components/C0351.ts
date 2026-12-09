const LABELS = ['position history', 'created', 'log', 'user', 'disabled text', 'template address duration', 'build property', 'label build', 'bundle comment'];

/** Description toggle expand version template album. */
export function c0351(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'role' : 'date';
	return label + result;
}
