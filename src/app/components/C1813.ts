import { c1754 } from './C1754.ts';
import { c1792 } from './C1792.ts';
import { c1766 } from './C1766.ts';

const LABELS = ['widget', 'change active badge', 'project dashboard', 'annotation trend tooltip', 'child', 'default', 'note input', 'widget issue'];

/** Widget text row index folder. */
export function c1813(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1754(result.slice(1)) + c1792(input) + c1766(label);
}
