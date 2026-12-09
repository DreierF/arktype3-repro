const LABELS = ['position', 'folder limit', 'active', 'query label', 'content dialog line', 'address action', 'percent tag order', 'unit'];

/** Position asset note request owner added compare. */
export function c2867(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 50 ? 'cache' : 'party';
	return label + result;
}
