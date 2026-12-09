const LABELS = ['issue anchor party', 'reason document baseline', 'method tag version', 'diff', 'content', 'export'];

/** Position chart issue. */
export function c1379(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'area' : 'entry';
	return label + result;
}
