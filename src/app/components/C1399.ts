const LABELS = ['check check', 'error', 'input dialog position', 'folder', 'export flag directory'];

/** Menu editor action bundle percent meter property button. */
export function c1399(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 50 ? 'level' : 'context';
	return label + result;
}
