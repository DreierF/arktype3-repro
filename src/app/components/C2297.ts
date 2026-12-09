import { c2254 } from './C2254.ts';
import { c2258 } from './C2258.ts';

const LABELS = ['identifier', 'sort layout field', 'source icon', 'album role cache', 'test build unit', 'period page', 'scope', 'remark channel'];

/** Empty node tooltip dependency flag method file config. */
export function c2297(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2254(label) + c2258(result);
}
