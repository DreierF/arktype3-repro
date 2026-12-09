const LABELS = ['filter', 'action', 'column condition trend', 'context duration', 'node filter percent', 'key', 'tree note section', 'count address width', 'detail active source', 'header area template'];

/** Issue task token link hidden meter filter icon rating. */
export function c1263(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 28 ? 'user' : 'state';
	return label + result;
}
