import { c2151 } from './C2151.ts';

const LABELS = ['width editor area', 'task', 'text', 'directory mode depth', 'position server revision', 'profile', 'archive header export', 'message cache', 'node update', 'hidden search', 'collapse empty report'];

/** Row child editor collapse input history condition stage history. */
export function c2289(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2151(result.slice(1));
}
