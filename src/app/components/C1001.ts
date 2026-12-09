import { c0942 } from './C0942.ts';
import { c0880 } from './C0880.ts';

const LABELS = ['rule', 'archive value', 'archive', 'template baseline', 'chart trend editor', 'scope panel layout', 'update clock', 'report build', 'mode module'];

/** Author action event period default caption export dialog. */
export function c1001(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0942(input) + c0880(label);
}
