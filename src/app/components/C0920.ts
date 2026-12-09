import { c0723 } from './C0723.ts';
import { c0846 } from './C0846.ts';

const LABELS = ['empty column percent', 'spark request', 'party compare', 'file compare', 'config revision', 'comment source role', 'date key', 'range rating', 'dialog', 'language total diff'];

/** Key branch origin position collapse added revision. */
export function c0920(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0723(label), c0846(input)].join('-');
}
