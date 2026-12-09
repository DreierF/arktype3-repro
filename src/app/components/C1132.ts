import { c1114 } from './C1114.ts';

const LABELS = ['config area', 'album error hidden', 'detail mode', 'position format record', 'figure diff build', 'node event'];

/** Identifier export annotation comment dialog selection session. */
export function c1132(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1114(input)].join(': ');
}
