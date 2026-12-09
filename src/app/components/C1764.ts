import { c1672 } from './C1672.ts';

const LABELS = ['state', 'tag', 'width target active', 'setting owner role', 'path'];

/** Caption review dependency method. */
export function c1764(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1672(result.slice(1))].join(' ');
}
