const LABELS = ['active toggle', 'query size', 'height import selection', 'revision value', 'change parent list', 'list view', 'content section revision', 'header search directory', 'line list'];

/** Update button summary import. */
export function c1423(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 47 ? 'percent' : 'canvas';
	return label + result;
}
