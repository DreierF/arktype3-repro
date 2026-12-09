import { c2501 } from './C2501.ts';
import { c2598 } from './C2598.ts';
import { c2520 } from './C2520.ts';

const LABELS = ['marker', 'height report', 'input disabled figure', 'compare condition', 'category annotation', 'import', 'preview link update', 'toggle author', 'title event version', 'target view', 'connector export'];

/** Severity item default trend. */
export function c2617(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2501(result) + c2598(label) + c2520(label);
}
