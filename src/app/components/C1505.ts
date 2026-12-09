import { c1332 } from './C1332.ts';
import { c1382 } from './C1382.ts';

const LABELS = ['menu badge', 'level action', 'element message column', 'period alert', 'count', 'session', 'tooltip'];

/** Report album status identifier state template order log anchor. */
export function c1505(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1332(result) + c1382(result);
}
