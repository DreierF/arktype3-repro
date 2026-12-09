import { c0534 } from './C0534.ts';

const LABELS = ['tag chart collapse', 'template chart badge', 'style version', 'origin template chart', 'added'];

/** State connector column key level. */
export function c0588(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0534(label)].join(': ');
}
