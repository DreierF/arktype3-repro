const LABELS = ['action', 'width toggle', 'request', 'archive template', 'dashboard figure directory', 'duration path channel'];

/** Field location scope request category percent tag format directory. */
export function c0959(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'anchor' : 'tooltip';
	return label + result;
}
