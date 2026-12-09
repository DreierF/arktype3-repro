import { c1122 } from './C1122.ts';
import { c1268 } from './C1268.ts';

const LABELS = ['channel', 'query rule', 'depth request server', 'profile cover node', 'baseline message table'];

/** Event role depth view archive bundle property stage node. */
export function c1305(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1122(result.slice(1)) + c1268(input);
}
