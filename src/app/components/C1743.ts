const LABELS = ['field tag', 'branch task owner', 'directory preview', 'warning category size', 'history', 'view', 'session', 'size unit action', 'category', 'task'];

/** Figure annotation index message party empty figure height percent. */
export function c1743(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'time' : 'node';
	return label + result;
}
