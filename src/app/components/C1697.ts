import { c1501 } from './C1501.ts';
import { c1570 } from './C1570.ts';
import { c1556 } from './C1556.ts';

const LABELS = ['dashboard model', 'table', 'mode', 'area health', 'collapse'];

/** Pattern result project alert progress height language role. */
export function c1697(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1501(input) + c1570(result.slice(1)) + c1556(result.slice(1));
}
