import { c0482 } from './C0482.ts';
import { c0463 } from './C0463.ts';
import { c0375 } from './C0375.ts';

const LABELS = ['channel', 'value', 'canvas', 'review', 'scope description build', 'review', 'thread', 'widget party'];

/** Name exterior party status archive. */
export function c0505(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0482(label) + c0463(result.slice(1)) + c0375(input);
}
