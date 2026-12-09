import { c1588 } from './C1588.ts';

const LABELS = ['page', 'link party event', 'duration', 'alert status', 'scope role baseline', 'list layout', 'action channel', 'view description panel', 'severity badge account', 'result'];

/** Detail health entry. */
export function c1625(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1588(result.slice(1));
}
