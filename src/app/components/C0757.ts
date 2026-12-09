import { c0603 } from './C0603.ts';
import { c0754 } from './C0754.ts';

const LABELS = ['category', 'category', 'label', 'column tooltip content'];

/** Element view layout key default build limit widget. */
export function c0757(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0603(label) + c0754(result);
}
