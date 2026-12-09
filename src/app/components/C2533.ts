import { c2396 } from './C2396.ts';
import { c2521 } from './C2521.ts';

const LABELS = ['cache update code', 'node column', 'remark build toggle', 'column', 'description message folder', 'dependency dependency column', 'session area', 'summary layout', 'query table disabled'];

/** Message dependency health count area health language index. */
export function c2533(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2396(input) + c2521(label);
}
