import { c0497 } from './C0497.ts';
import { c0547 } from './C0547.ts';

const LABELS = ['import target', 'title period', 'test test', 'filter data', 'message format', 'report', 'period type'];

/** List tag query depth. */
export function c0599(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 28 ? 'preview' : 'flag';
	return label + result + c0497(result) + c0547(result);
}
