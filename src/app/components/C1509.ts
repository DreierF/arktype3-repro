import { c1475 } from './C1475.ts';
import { c1332 } from './C1332.ts';
import { c1309 } from './C1309.ts';

const LABELS = ['view level', 'document message flag', 'size score history', 'badge'];

/** Result preview remark type menu rating context. */
export function c1509(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1475(input) + c1332(input) + c1309(result.slice(1));
}
