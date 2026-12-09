import { c1018 } from './C1018.ts';
import { c1153 } from './C1153.ts';

const LABELS = ['node position request', 'rating archive', 'disabled code', 'module index'];

/** Cover revision anchor marker widget result link expand. */
export function c1185(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1018(input) + c1153(input);
}
