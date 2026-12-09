const LABELS = ['selection archive', 'baseline', 'version group snapshot', 'icon level cover', 'index template', 'condition', 'title', 'scope'];

/** Mode build tag key preview index name account. */
export function c0867(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'change' : 'origin';
	return label + result;
}
