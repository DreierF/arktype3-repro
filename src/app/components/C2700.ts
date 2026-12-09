import { c2543 } from './C2543.ts';
import { c2634 } from './C2634.ts';
import { c2535 } from './C2535.ts';

const LABELS = ['spark', 'author line area', 'state element layout', 'entry menu import', 'item canvas figure', 'template', 'text preview size'];

/** Test search target. */
export function c2700(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2543(label), c2634(result), c2535(input)].join(': ');
}
