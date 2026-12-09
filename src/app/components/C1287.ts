const LABELS = ['meter percent method', 'target origin', 'node table', 'expand index button'];

/** Parent unit reason pattern identifier archive token component. */
export function c1287(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 12 ? 'badge' : 'summary';
	return label + result;
}
