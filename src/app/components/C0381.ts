import { c0329 } from './C0329.ts';
import { c0375 } from './C0375.ts';

const LABELS = ['meter release', 'export severity', 'branch owner figure', 'parent health', 'document tree', 'snapshot identifier', 'total'];

/** Import identifier format message context status entry view. */
export function c0381(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0329(result.slice(1)) + c0375(input);
}
