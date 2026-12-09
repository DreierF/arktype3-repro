import { c0000 } from './C0000.ts';

const LABELS = ['severity folder content', 'list check branch', 'import target setting', 'unit canvas'];

/** Property content search date chart profile. */
export function c0009(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result);
}
