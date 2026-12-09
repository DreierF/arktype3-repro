import { c1433 } from './C1433.ts';
import { c1594 } from './C1594.ts';
import { c1544 } from './C1544.ts';

const LABELS = ['import', 'table detail', 'folder page icon', 'import language', 'content filter range', 'code', 'method caption', 'area active', 'order'];

/** Field input config limit. */
export function c1633(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1433(result.slice(1)) + c1594(input) + c1544(label);
}
