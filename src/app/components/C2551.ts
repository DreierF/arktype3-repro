const LABELS = ['date style', 'condition key', 'value order unit', 'loading order task', 'spark figure count', 'branch disabled section', 'clock', 'health', 'test icon', 'remark', 'preview'];

/** Export data uptake token step. */
export function c2551(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'trend' : 'tree';
	return label + result;
}
