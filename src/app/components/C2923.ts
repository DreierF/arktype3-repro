const LABELS = ['rating', 'column meter', 'data task', 'mode spark filter', 'percent bundle'];

/** Table row line layout report limit. */
export function c2923(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'dashboard' : 'property';
	return label + result;
}
