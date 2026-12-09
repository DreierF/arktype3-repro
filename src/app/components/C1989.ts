import { c1819 } from './C1819.ts';

const LABELS = ['module condition depth', 'label', 'link', 'card view model', 'cache', 'name percent', 'request', 'step rule', 'expand cover', 'pattern', 'icon data', 'revision'];

/** Property order level diff input reason warning input icon. */
export function c1989(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1819(input);
}
