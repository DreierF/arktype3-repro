import { c0339 } from './C0339.ts';

const LABELS = ['file score profile', 'alert', 'dashboard created period', 'range', 'record height', 'default', 'report duration document', 'key'];

/** File size party source exterior title change chart. */
export function c0388(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0339(input)].join('-');
}
