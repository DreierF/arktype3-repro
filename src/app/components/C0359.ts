const LABELS = ['collapse', 'result limit percent', 'project query card', 'list annotation spark', 'default', 'config', 'figure width report', 'percent name', 'parent action', 'compare action dialog', 'view flag issue', 'canvas size'];

/** Label position default score directory exterior. */
export function c0359(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'count' : 'task';
	return label + result;
}
