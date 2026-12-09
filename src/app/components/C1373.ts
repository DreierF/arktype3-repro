import { c1194 } from './C1194.ts';
import { c1227 } from './C1227.ts';
import { c1271 } from './C1271.ts';

const LABELS = ['flag', 'spark', 'field', 'setting limit', 'thread state model', 'report warning task'];

/** Caption archive option total height reason spark loading. */
export function c1373(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1194(result.slice(1)) + c1227(label) + c1271(input);
}
