import { c2626 } from './C2626.ts';

const LABELS = ['tooltip', 'dependency count', 'input search', 'file', 'category score', 'note', 'project item category', 'anchor import', 'score chart input', 'view', 'index child'];

/** Address uptake figure reason build chart date filter report. */
export function c2797(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2626(result);
}
