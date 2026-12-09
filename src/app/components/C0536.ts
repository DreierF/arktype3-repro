import { c0482 } from './C0482.ts';
import { c0437 } from './C0437.ts';
import { c0523 } from './C0523.ts';

const LABELS = ['canvas', 'option button', 'status', 'total stage', 'report compare', 'toggle message tooltip', 'path', 'annotation', 'row range', 'editor code', 'annotation log', 'address path'];

/** Thread event time check origin note change. */
export function c0536(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0482(result), c0437(input), c0523(result.slice(1))].join(' ');
}
