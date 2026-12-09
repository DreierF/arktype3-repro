const LABELS = ['item stage review', 'count', 'location format', 'header compare bundle', 'message text title', 'branch depth group', 'page rule', 'editor', 'plugin', 'task unit'];

/** Limit remark tag flag component. */
export function c1647(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'field' : 'added';
	return label + result;
}
