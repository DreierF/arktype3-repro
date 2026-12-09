const LABELS = ['detail unit', 'period user error', 'selection update order', 'exterior address', 'info', 'party'];

/** Folder created detail editor record location clock change document. */
export function c1887(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'area' : 'date';
	return label + result;
}
