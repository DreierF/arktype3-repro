import { c0015 } from './C0015.ts';
import { c0077 } from './C0077.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['key', 'import', 'unit time action', 'uptake remark snapshot', 'title trend snapshot', 'summary mode', 'profile meter width'];

/** Detail address note check property comment detail event. */
export function c0164(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0015(result), c0077(result), c0000(result.slice(1))].join(' ');
}
