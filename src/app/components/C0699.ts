import { c0567 } from './C0567.ts';
import { c0643 } from './C0643.ts';

const LABELS = ['icon tree module', 'marker', 'icon', 'history', 'row', 'marker view language', 'hidden', 'description card', 'user cache section', 'section dialog value'];

/** Spark annotation widget config author bundle summary spark label. */
export function c0699(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 11 ? 'input' : 'table';
	return label + result + c0567(input) + c0643(input);
}
