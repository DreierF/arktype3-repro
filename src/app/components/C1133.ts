import { c1007 } from './C1007.ts';
import { c1058 } from './C1058.ts';

const LABELS = ['caption export plugin', 'address', 'clock note state', 'component party', 'code'];

/** Percent size task size server empty config total compare. */
export function c1133(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1007(result.slice(1)) + c1058(result);
}
