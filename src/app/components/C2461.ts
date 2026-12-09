import { c2286 } from './C2286.ts';
import { c2282 } from './C2282.ts';

const LABELS = ['log', 'header test', 'info expand', 'severity figure step', 'build change', 'tooltip tree'];

/** List content action rule element count token anchor. */
export function c2461(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2286(result) + c2282(label);
}
