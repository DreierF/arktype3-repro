import { c0888 } from './C0888.ts';
import { c0930 } from './C0930.ts';
import { c0952 } from './C0952.ts';

const LABELS = ['parent format', 'folder', 'total button', 'role test', 'table', 'account setting', 'owner group menu', 'info', 'plugin filter area', 'unit percent', 'change'];

/** Account score editor alert. */
export function c0997(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0888(result) + c0930(result) + c0952(result);
}
