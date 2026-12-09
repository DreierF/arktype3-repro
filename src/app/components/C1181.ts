import { c1126 } from './C1126.ts';
import { c1122 } from './C1122.ts';
import { c1082 } from './C1082.ts';

const LABELS = ['exterior code dialog', 'type', 'cache connector warning', 'history', 'format duration', 'token scope style', 'remark preview request', 'card progress empty', 'active field'];

/** Tag branch row. */
export function c1181(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1126(result) + c1122(result) + c1082(result);
}
