import { c1899 } from './C1899.ts';

const LABELS = ['action', 'active revision', 'status disabled uptake', 'mode', 'origin rating', 'mode dialog comment', 'record', 'info level', 'line export panel', 'file', 'model asset level', 'column pattern'];

/** Plugin progress limit time collapse. */
export function c1925(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1899(input);
}
