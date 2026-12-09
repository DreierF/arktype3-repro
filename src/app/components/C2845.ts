import { c2795 } from './C2795.ts';
import { c2712 } from './C2712.ts';

const LABELS = ['figure pattern address', 'target', 'release', 'folder status', 'width', 'file text config', 'bundle flag', 'thread panel', 'header entry caption', 'percent height icon'];

/** Pattern status code reason added mode origin token. */
export function c2845(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2795(result) + c2712(result);
}
