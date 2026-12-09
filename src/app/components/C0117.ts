import { c0040 } from './C0040.ts';
import { c0089 } from './C0089.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['tree template entry', 'badge detail', 'owner menu', 'node diff rating', 'thread line', 'percent', 'path folder note', 'status', 'page component test'];

/** Active height disabled section. */
export function c0117(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0040(input) + c0089(result.slice(1)) + c0000(result);
}
