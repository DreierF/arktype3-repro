import { c0267 } from './C0267.ts';
import { c0130 } from './C0130.ts';

const LABELS = ['language tooltip date', 'widget', 'language anchor', 'unit', 'input header change', 'format size', 'default', 'directory section channel', 'note result'];

/** Target check pattern module link condition event time step. */
export function c0280(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0267(result), c0130(label)].join('-');
}
