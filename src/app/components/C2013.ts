import { c1936 } from './C1936.ts';
import { c1912 } from './C1912.ts';

const LABELS = ['index', 'active', 'spark asset', 'setting tree', 'snapshot menu', 'file', 'account setting'];

/** Child score limit search hidden column area. */
export function c2013(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1936(result.slice(1)) + c1912(result);
}
