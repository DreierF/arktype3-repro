import { c0291 } from './C0291.ts';
import { c0393 } from './C0393.ts';

const LABELS = ['property revision', 'test server section', 'warning', 'level', 'history', 'alert trend anchor', 'description', 'health note percent', 'export condition', 'dashboard', 'index badge time'];

/** Trend index build author value health update. */
export function c0473(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0291(label) + c0393(input);
}
