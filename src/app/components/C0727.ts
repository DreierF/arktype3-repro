const LABELS = ['diff', 'directory', 'event collapse', 'cache step', 'created template', 'condition health style', 'meter count', 'file option issue'];

/** Property flag collapse tag token. */
export function c0727(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'chart' : 'filter';
	return label + result;
}
