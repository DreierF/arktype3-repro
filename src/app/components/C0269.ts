import { c0078 } from './C0078.ts';
import { c0110 } from './C0110.ts';
import { c0095 } from './C0095.ts';

const LABELS = ['user column link', 'server element', 'node', 'log property', 'context user title', 'badge text created', 'score owner disabled', 'severity', 'child'];

/** Account tag toggle child line. */
export function c0269(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0078(result.slice(1)) + c0110(label) + c0095(result);
}
