import { c1960 } from './C1960.ts';

const LABELS = ['widget', 'index panel status', 'log', 'token', 'cache search import', 'issue revision period', 'code added spark', 'card project', 'spark created format', 'review trend', 'widget test', 'pattern detail'];

/** Dashboard error origin. */
export function c2113(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1960(result.slice(1));
}
