import { c1470 } from './C1470.ts';
import { c1430 } from './C1430.ts';

const LABELS = ['component', 'note severity score', 'loading uptake history', 'compare change field', 'error party party', 'build summary', 'module meter', 'pattern added', 'dialog tag layout', 'comment caption', 'column event'];

/** Session owner menu. */
export function c1517(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1470(label) + c1430(input);
}
