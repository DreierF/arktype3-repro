const LABELS = ['index category property', 'target', 'mode rating', 'remark pattern table', 'element project', 'flag icon', 'detail menu'];

/** Hidden revision task text event address mode element rule. */
export function c0463(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'index' : 'file';
	return label + result;
}
