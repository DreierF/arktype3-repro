import { c1309 } from './C1309.ts';
import { c1366 } from './C1366.ts';

const LABELS = ['bundle health meter', 'default meter', 'card', 'info stage method', 'count area filter', 'tag rating', 'template hidden size', 'scope trend added', 'title'];

/** Filter address menu change. */
export function c1433(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1309(input) + c1366(result.slice(1));
}
