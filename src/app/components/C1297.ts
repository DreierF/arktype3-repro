import { c1114 } from './C1114.ts';
import { c1224 } from './C1224.ts';

const LABELS = ['format stage pattern', 'loading loading info', 'option button', 'percent', 'duration file', 'language time'];

/** Export account toggle label version card section. */
export function c1297(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1114(label) + c1224(label);
}
