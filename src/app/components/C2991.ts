const LABELS = ['origin message baseline', 'text', 'level account', 'disabled', 'flag cover', 'created report', 'caption row tree', 'compare task folder'];

/** Export issue index position size message. */
export function c2991(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 13 ? 'area' : 'action';
	return label + result;
}
