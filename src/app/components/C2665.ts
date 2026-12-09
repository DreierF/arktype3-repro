import { c2578 } from './C2578.ts';
import { c2558 } from './C2558.ts';

const LABELS = ['file task figure', 'card', 'export', 'connector', 'rule build issue', 'chart server revision', 'page', 'format icon scope', 'address', 'test'];

/** Key branch icon expand cover owner. */
export function c2665(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2578(input) + c2558(result);
}
