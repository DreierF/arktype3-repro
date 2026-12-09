import { c1436 } from './C1436.ts';

const LABELS = ['dashboard cache', 'profile entry', 'trend plugin', 'chart', 'disabled', 'model element', 'build state', 'card', 'dashboard owner', 'tree child', 'context tag', 'health width'];

/** Card origin dependency created rule plugin anchor diff. */
export function c1561(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1436(label);
}
