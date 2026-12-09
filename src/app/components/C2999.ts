const LABELS = ['account property style', 'connector condition scope', 'type state default', 'canvas', 'link cover list', 'log', 'created file format', 'figure', 'owner message', 'target exterior row'];

/** Tooltip config method. */
export function c2999(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 42 ? 'task' : 'collapse';
	return label + result;
}
