import { c1261 } from './C1261.ts';
import { c1288 } from './C1288.ts';
import { c1184 } from './C1184.ts';

const LABELS = ['style comment tree', 'history profile text', 'percent section action', 'album', 'dependency severity', 'marker'];

/** Search comment dependency value cache. */
export function c1377(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1261(result) + c1288(result) + c1184(input);
}
