import { c0002 } from './C0002.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['build', 'widget', 'flag row comment', 'category', 'entry editor reason', 'exterior chart', 'page release', 'address entry layout', 'bundle task panel'];

/** Type condition action review card warning. */
export function c0033(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0002(result.slice(1)) + c0000(label);
}
