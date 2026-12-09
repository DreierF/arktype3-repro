import { c2590 } from './C2590.ts';
import { c2565 } from './C2565.ts';

const LABELS = ['review content method', 'label', 'trend info', 'archive preview active', 'node', 'tree time', 'expand profile', 'stage toggle baseline', 'config bundle style'];

/** Clock view size. */
export function c2613(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2590(result) + c2565(result.slice(1));
}
