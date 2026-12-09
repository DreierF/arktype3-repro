const LABELS = ['profile plugin', 'config', 'target', 'default build', 'selection', 'remark', 'sort tree', 'code', 'history description', 'sort', 'change spark', 'loading mode'];

/** Value history document text update rule pattern active code. */
export function c1445(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
