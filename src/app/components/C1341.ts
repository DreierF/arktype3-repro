import { c1322 } from './C1322.ts';
import { c1315 } from './C1315.ts';

const LABELS = ['empty', 'line step branch', 'remark', 'diff code filter', 'state parent entry', 'rule mode', 'author export', 'area position clock', 'column history input', 'order'];

/** Category dependency percent dashboard asset check level report plugin. */
export function c1341(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1322(result.slice(1)) + c1315(result);
}
