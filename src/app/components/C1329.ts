import { c1183 } from './C1183.ts';
import { c1222 } from './C1222.ts';
import { c1272 } from './C1272.ts';

const LABELS = ['info plugin', 'info', 'report review spark', 'test toggle', 'reason option', 'group marker canvas'];

/** Plugin disabled figure figure. */
export function c1329(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1183(label) + c1222(result.slice(1)) + c1272(result.slice(1));
}
