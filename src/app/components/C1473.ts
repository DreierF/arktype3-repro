import { c1433 } from './C1433.ts';
import { c1283 } from './C1283.ts';
import { c1295 } from './C1295.ts';

const LABELS = ['line', 'index', 'file', 'release total', 'created value author', 'annotation caption entry', 'level document', 'card date task'];

/** Component section diff limit cover parent count. */
export function c1473(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1433(input) + c1283(input) + c1295(input);
}
