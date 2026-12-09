import { c1205 } from './C1205.ts';
import { c1072 } from './C1072.ts';
import { c1134 } from './C1134.ts';

const LABELS = ['task user option', 'import area', 'default chart', 'active', 'limit editor session', 'depth result list', 'meter clock', 'health title order', 'dialog severity', 'bundle index panel', 'config table section'];

/** Table address dashboard. */
export function c1245(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1205(result) + c1072(result) + c1134(result.slice(1));
}
