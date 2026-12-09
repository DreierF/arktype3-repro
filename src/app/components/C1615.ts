const LABELS = ['field meter', 'card area', 'status', 'remark height tag', 'scope identifier', 'tree', 'anchor stage', 'page revision header', 'summary', 'exterior report', 'import record order'];

/** Stage option source dialog score hidden. */
export function c1615(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 32 ? 'review' : 'sort';
	return label + result;
}
