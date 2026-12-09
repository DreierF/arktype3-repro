import { c1457 } from './C1457.ts';
import { c1617 } from './C1617.ts';

const LABELS = ['owner folder', 'layout style meter', 'category summary widget', 'bundle comment stage', 'file', 'canvas period', 'account tag test', 'template widget', 'panel', 'canvas flag', 'session field location', 'event role badge'];

/** Update message owner message table target account bundle. */
export function c1649(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1457(result.slice(1)) + c1617(result);
}
