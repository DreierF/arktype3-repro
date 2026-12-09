const LABELS = ['party event', 'query compare style', 'issue', 'format directory remark', 'category', 'field hidden', 'depth setting link'];

/** Model disabled history result. */
export function c0099(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 14 ? 'row' : 'line';
	return label + result;
}
