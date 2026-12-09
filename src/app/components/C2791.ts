const LABELS = ['channel identifier', 'annotation', 'module', 'location', 'depth warning selection', 'project panel', 'author', 'spark', 'label note profile', 'added dialog', 'table duration tree'];

/** Progress type name record default. */
export function c2791(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 22 ? 'tag' : 'count';
	return label + result;
}
