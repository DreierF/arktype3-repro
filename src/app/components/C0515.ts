const LABELS = ['album', 'range expand', 'cache depth context', 'comment range trend', 'meter info'];

/** Total section list element time asset marker style stage. */
export function c0515(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 12 ? 'dialog' : 'model';
	return label + result;
}
