import { c0755 } from './C0755.ts';
import { c0807 } from './C0807.ts';

const LABELS = ['header comment disabled', 'type marker tag', 'directory dialog', 'log meter user', 'marker health', 'category target label', 'comment', 'meter', 'value percent', 'bundle duration diff', 'order party', 'line cover'];

/** Total review value added type figure template. */
export function c0913(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0755(input) + c0807(label);
}
