const LABELS = ['query action', 'result', 'update code caption', 'baseline selection', 'editor', 'column toggle', 'height code header', 'rule count', 'depth marker level', 'toggle', 'button name', 'content message branch'];

/** Size mode icon. */
export function c1613(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
