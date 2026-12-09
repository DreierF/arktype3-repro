import { c0502 } from './C0502.ts';
import { c0614 } from './C0614.ts';

const LABELS = ['folder name', 'token', 'source menu language', 'value', 'date update empty', 'dependency bundle property', 'dialog default log', 'dialog result version'];

/** Column depth date remark severity search. */
export function c0632(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0502(result.slice(1)), c0614(result.slice(1))].join(' ');
}
