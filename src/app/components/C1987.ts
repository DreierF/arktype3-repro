const LABELS = ['message address group', 'type chart', 'table', 'table', 'bundle', 'reason location', 'group', 'context score', 'element depth', 'role rule badge'];

/** Module location module. */
export function c1987(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'path' : 'message';
	return label + result;
}
