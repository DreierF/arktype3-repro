import { c1096 } from './C1096.ts';
import { c1106 } from './C1106.ts';

const LABELS = ['diff', 'loading', 'collapse category', 'badge role log', 'change reason', 'export', 'active status', 'folder tag update', 'export element channel', 'line', 'exterior detail label'];

/** Sort height item dependency description issue collapse. */
export function c1157(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1096(result) + c1106(result);
}
