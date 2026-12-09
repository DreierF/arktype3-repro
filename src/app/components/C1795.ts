const LABELS = ['format list', 'node model', 'depth list', 'album', 'comment toggle'];

/** Language action sort hidden. */
export function c1795(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'cache' : 'category';
	return label + result;
}
