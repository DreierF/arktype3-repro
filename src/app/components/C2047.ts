const LABELS = ['level layout', 'profile address source', 'dialog', 'user', 'log party spark', 'name progress', 'badge', 'import', 'parent action', 'config header'];

/** Property review chart. */
export function c2047(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 42 ? 'default' : 'table';
	return label + result;
}
