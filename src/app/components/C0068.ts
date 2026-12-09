import { c0000 } from './C0000.ts';

const LABELS = ['area area', 'tag input value', 'snapshot', 'badge position width', 'preview'];

/** Item plugin description severity address. */
export function c0068(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(result.slice(1))].join('/');
}
