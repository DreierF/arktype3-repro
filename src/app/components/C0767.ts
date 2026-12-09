const LABELS = ['query', 'component key cache', 'description column toggle', 'badge period', 'parent error', 'note added', 'header', 'export tooltip', 'data method', 'snapshot category', 'item address height', 'progress'];

/** Compare default task document value name row. */
export function c0767(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'action' : 'height';
	return label + result;
}
