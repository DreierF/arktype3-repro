import { c1915 } from './C1915.ts';
import { c1846 } from './C1846.ts';

const LABELS = ['style limit active', 'row size', 'progress', 'hidden height profile', 'table', 'entry', 'item trend module', 'alert', 'source', 'time', 'score tooltip check'];

/** Report period tree exterior. */
export function c2031(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'hidden' : 'percent';
	return label + result + c1915(result.slice(1)) + c1846(label);
}
