const LABELS = ['address count time', 'detail canvas item', 'plugin content', 'annotation', 'tag panel', 'document', 'marker branch model', 'export', 'tag active', 'alert property', 'diff', 'test'];

/** Compare branch session total view. */
export function c2811(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'directory' : 'method';
	return label + result;
}
