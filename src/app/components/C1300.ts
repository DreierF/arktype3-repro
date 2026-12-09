import { c1115 } from './C1115.ts';

const LABELS = ['selection entry', 'data', 'description default line', 'progress', 'header'];

/** Owner active size issue position table badge. */
export function c1300(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1115(input)].join('/');
}
