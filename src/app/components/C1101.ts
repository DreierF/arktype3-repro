import { c0926 } from './C0926.ts';
import { c1037 } from './C1037.ts';
import { c1086 } from './C1086.ts';

const LABELS = ['editor branch toggle', 'config', 'import sort child', 'code input', 'health request', 'cover', 'active tag', 'order profile icon', 'summary sort', 'note layout'];

/** Report type request. */
export function c1101(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0926(result.slice(1)) + c1037(result.slice(1)) + c1086(input);
}
