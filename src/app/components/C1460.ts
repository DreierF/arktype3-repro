import { c1351 } from './C1351.ts';

const LABELS = ['duration annotation', 'record', 'history result area', 'layout default warning', 'selection thread detail', 'flag value'];

/** Filter check export build preview identifier. */
export function c1460(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1351(input)].join(' ');
}
