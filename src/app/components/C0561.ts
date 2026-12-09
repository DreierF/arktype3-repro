import { c0475 } from './C0475.ts';
import { c0445 } from './C0445.ts';
import { c0488 } from './C0488.ts';

const LABELS = ['author address rating', 'data', 'default', 'widget', 'identifier category', 'stage', 'value total language', 'log'];

/** Score uptake anchor release parent content cache. */
export function c0561(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0475(result.slice(1)) + c0445(label) + c0488(input);
}
