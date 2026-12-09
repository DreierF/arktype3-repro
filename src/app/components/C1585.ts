import { c1445 } from './C1445.ts';

const LABELS = ['module', 'thread', 'task node', 'connector', 'version', 'review asset', 'page revision', 'project', 'sort folder row', 'added'];

/** Page node dashboard chart index. */
export function c1585(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1445(input);
}
