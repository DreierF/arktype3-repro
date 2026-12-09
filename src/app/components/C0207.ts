import { c0178 } from './C0178.ts';
import { c0162 } from './C0162.ts';
import { c0068 } from './C0068.ts';

const LABELS = ['path', 'note', 'baseline', 'exterior title', 'search mode'];

/** Preview period card log collapse description input. */
export function c0207(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 33 ? 'column' : 'description';
	return label + result + c0178(result.slice(1)) + c0162(input) + c0068(result);
}
