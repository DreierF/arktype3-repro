import { c0342 } from './C0342.ts';
import { c0470 } from './C0470.ts';

const LABELS = ['dashboard check content', 'filter position', 'added', 'input', 'button party token', 'plugin date', 'location rating', 'content query sort', 'panel', 'history clock', 'party'];

/** Canvas percent position content. */
export function c0497(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0342(result.slice(1)) + c0470(label);
}
