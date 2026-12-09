const LABELS = ['active loading empty', 'tooltip summary', 'index anchor parent', 'list target', 'data event', 'module owner'];

/** Caption selection state header change target period row update. */
export function c0879(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'position' : 'setting';
	return label + result;
}
