import { c2542 } from './C2542.ts';
import { c2407 } from './C2407.ts';
import { c2399 } from './C2399.ts';

const LABELS = ['tag', 'profile', 'preview', 'entry title figure', 'selection', 'active', 'server trend test', 'tree area baseline', 'element summary'];

/** Property change target column content. */
export function c2573(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2542(label) + c2407(input) + c2399(input);
}
