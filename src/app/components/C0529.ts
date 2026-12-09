import { c0360 } from './C0360.ts';
import { c0426 } from './C0426.ts';
import { c0516 } from './C0516.ts';

const LABELS = ['loading duration', 'info channel', 'language panel', 'report widget', 'directory clock issue', 'description note', 'position target text', 'sort', 'info message import', 'parent method'];

/** Warning anchor property name list report code editor. */
export function c0529(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0360(input) + c0426(label) + c0516(result.slice(1));
}
