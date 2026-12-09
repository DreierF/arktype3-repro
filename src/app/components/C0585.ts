import { c0397 } from './C0397.ts';
import { c0523 } from './C0523.ts';

const LABELS = ['list rating reason', 'range', 'value', 'condition panel loading'];

/** Added record parent release task description annotation style widget. */
export function c0585(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0397(label) + c0523(result.slice(1));
}
