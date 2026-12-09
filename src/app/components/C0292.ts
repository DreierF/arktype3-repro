import { c0229 } from './C0229.ts';

const LABELS = ['author parent', 'account log', 'step', 'anchor', 'history model status', 'party', 'path model info', 'input', 'score condition branch', 'range account', 'snapshot', 'type action'];

/** Stage marker card period module search. */
export function c0292(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0229(label)].join(': ');
}
