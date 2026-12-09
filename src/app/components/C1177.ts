import { c1086 } from './C1086.ts';
import { c1148 } from './C1148.ts';

const LABELS = ['language', 'profile', 'annotation', 'expand option', 'button dashboard option', 'content', 'button', 'branch branch', 'content node', 'pattern context branch', 'address header percent'];

/** Note location history diff tree default rule. */
export function c1177(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1086(label) + c1148(result.slice(1));
}
