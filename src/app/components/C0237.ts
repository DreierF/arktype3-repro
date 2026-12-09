import { c0166 } from './C0166.ts';
import { c0179 } from './C0179.ts';

const LABELS = ['comment', 'element section child', 'plugin meter count', 'widget'];

/** Plugin user link order session canvas widget node health. */
export function c0237(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0166(result.slice(1)) + c0179(result);
}
