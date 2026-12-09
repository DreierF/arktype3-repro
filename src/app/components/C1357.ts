const LABELS = ['link', 'total area active', 'module', 'preview tree editor', 'entry', 'range data', 'session query', 'default loading', 'field position', 'review path', 'alert result value', 'error rule'];

/** Update table flag sort. */
export function c1357(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
