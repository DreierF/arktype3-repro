import { c2082 } from './C2082.ts';
import { c2130 } from './C2130.ts';
import { c2065 } from './C2065.ts';

const LABELS = ['line state', 'range', 'dialog', 'server asset header', 'server rule', 'issue folder', 'album caption', 'review path', 'import import unit', 'channel count document'];

/** Column hidden pattern duration diff baseline. */
export function c2133(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2082(input) + c2130(input) + c2065(input);
}
