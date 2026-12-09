const LABELS = ['active', 'change', 'check', 'tree', 'selection card', 'field'];

/** Tag card identifier layout release index entry. */
export function c0291(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'tree' : 'document';
	return label + result;
}
