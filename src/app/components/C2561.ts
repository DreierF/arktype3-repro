import { c2407 } from './C2407.ts';
import { c2482 } from './C2482.ts';

const LABELS = ['loading author', 'icon', 'format user mode', 'type content project', 'progress account header', 'change', 'table type tag', 'cache', 'line total'];

/** Archive user entry component channel review label step. */
export function c2561(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2407(result.slice(1)) + c2482(label);
}
