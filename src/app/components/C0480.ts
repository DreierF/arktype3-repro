import { c0374 } from './C0374.ts';

const LABELS = ['widget info template', 'identifier', 'log', 'asset document'];

/** Input comment rating unit account. */
export function c0480(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0374(result)].join(' ');
}
