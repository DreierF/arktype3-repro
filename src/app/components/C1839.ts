const LABELS = ['connector', 'entry area default', 'scope position health', 'reason', 'page status', 'list', 'format diff section', 'identifier parent connector', 'diff figure profile', 'compare trend origin', 'sort state height', 'child dashboard date'];

/** Dashboard scope item category result sort button. */
export function c1839(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'diff' : 'level';
	return label + result;
}
