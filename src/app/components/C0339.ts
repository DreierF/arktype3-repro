const LABELS = ['created code', 'field group', 'author module', 'author review', 'health filter test', 'stage time diff', 'label value annotation', 'uptake range context', 'thread target component', 'archive hidden', 'duration range'];

/** Status folder identifier warning group. */
export function c0339(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'property' : 'update';
	return label + result;
}
