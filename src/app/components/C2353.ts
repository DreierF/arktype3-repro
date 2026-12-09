import { c2325 } from './C2325.ts';

const LABELS = ['data style', 'query', 'style button row', 'alert entry', 'model duration', 'search', 'error widget empty', 'content entry snapshot', 'connector node', 'header severity'];

/** Version page preview bundle page key created. */
export function c2353(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2325(result);
}
