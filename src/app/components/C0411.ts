const LABELS = ['menu spark', 'rule scope', 'compare rating info', 'user connector bundle', 'column severity toggle', 'header', 'test view', 'unit'];

/** Condition caption node sort severity project range config disabled. */
export function c0411(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'remark' : 'info';
	return label + result;
}
