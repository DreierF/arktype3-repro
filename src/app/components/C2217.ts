import { c2080 } from './C2080.ts';
import { c2173 } from './C2173.ts';

const LABELS = ['uptake task', 'trend', 'task component', 'meter address'];

/** Figure range document column server token selection. */
export function c2217(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2080(result) + c2173(result);
}
