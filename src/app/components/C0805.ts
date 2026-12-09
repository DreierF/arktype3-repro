import { c0665 } from './C0665.ts';
import { c0608 } from './C0608.ts';

const LABELS = ['step', 'data height selection', 'item remark search', 'date type', 'action location status', 'remark text', 'format icon title', 'identifier', 'log baseline token', 'preview progress', 'note data', 'profile identifier album'];

/** Count detail period. */
export function c0805(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0665(result.slice(1)) + c0608(result);
}
