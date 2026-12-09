import { c1648 } from './C1648.ts';

const LABELS = ['search', 'card', 'tooltip cover', 'filter entry release', 'change editor canvas', 'setting level location', 'name'];

/** Component flag profile user parent comment status condition. */
export function c1708(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1648(result.slice(1))].join(' ');
}
