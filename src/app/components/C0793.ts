import { c0699 } from './C0699.ts';
import { c0765 } from './C0765.ts';

const LABELS = ['directory cache preview', 'spark list test', 'meter album', 'value flag', 'total', 'revision user rating'];

/** Connector editor badge description row target. */
export function c0793(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0699(label) + c0765(result);
}
