const LABELS = ['link anchor', 'toggle rule element', 'panel', 'editor total channel', 'widget', 'address', 'location empty template', 'reason time trend', 'table'];

/** Total trend method address tree. */
export function c0487(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'card' : 'template';
	return label + result;
}
