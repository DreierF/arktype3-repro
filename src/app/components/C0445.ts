import { c0418 } from './C0418.ts';
import { c0248 } from './C0248.ts';

const LABELS = ['reason', 'detail progress', 'option depth party', 'area condition branch', 'request path detail', 'record directory author', 'release health', 'note width path', 'setting'];

/** Loading layout height tooltip token rule. */
export function c0445(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0418(label) + c0248(input);
}
