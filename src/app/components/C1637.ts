import { c1569 } from './C1569.ts';

const LABELS = ['menu active clock', 'spark connector', 'reason change history', 'target data', 'chart tree', 'baseline marker', 'area', 'user server condition', 'depth', 'layout context preview'];

/** Child file table trend date check message default area. */
export function c1637(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1569(label);
}
