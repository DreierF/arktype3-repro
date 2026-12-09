import { c0999 } from './C0999.ts';
import { c0993 } from './C0993.ts';
import { c0965 } from './C0965.ts';

const LABELS = ['pattern layout', 'category stage', 'detail', 'value', 'project caption', 'collapse', 'clock size', 'format', 'count key'];

/** Context query dialog rating property input folder location. */
export function c1097(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0999(input) + c0993(result.slice(1)) + c0965(label);
}
