import { c0138 } from './C0138.ts';

const LABELS = ['empty alert alert', 'template', 'origin channel task', 'position', 'card dependency percent', 'request collapse page', 'baseline query', 'log uptake directory', 'dependency', 'setting content parent'];

/** Size sort method issue request collapse meter preview input. */
export function c0240(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0138(label)].join(': ');
}
