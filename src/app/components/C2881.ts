import { c2798 } from './C2798.ts';

const LABELS = ['record baseline figure', 'icon project', 'owner error node', 'tooltip period', 'stage tooltip', 'reason default', 'test line spark', 'reason menu event'];

/** Update component error element filter dashboard module format revision. */
export function c2881(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2798(label);
}
