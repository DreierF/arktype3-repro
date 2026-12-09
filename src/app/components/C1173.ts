import { c1037 } from './C1037.ts';
import { c1050 } from './C1050.ts';

const LABELS = ['check', 'created', 'remark', 'step', 'warning key tooltip', 'location marker', 'option collapse'];

/** Disabled table report record scope. */
export function c1173(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1037(label) + c1050(result.slice(1));
}
