import { c2000 } from './C2000.ts';
import { c1879 } from './C1879.ts';
import { c1940 } from './C1940.ts';

const LABELS = ['trend', 'import created', 'config width', 'remark layout', 'template profile empty', 'option', 'table issue import', 'search header', 'index uptake', 'layout element', 'task panel'];

/** Author server report directory meter name title. */
export function c2021(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2000(result.slice(1)) + c1879(result.slice(1)) + c1940(result.slice(1));
}
