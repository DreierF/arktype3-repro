import { c0401 } from './C0401.ts';
import { c0388 } from './C0388.ts';
import { c0345 } from './C0345.ts';

const LABELS = ['event text total', 'release time', 'stage', 'preview', 'code archive preview', 'element', 'count'];

/** Area key condition spark count. */
export function c0409(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0401(result.slice(1)) + c0388(input) + c0345(result.slice(1));
}
