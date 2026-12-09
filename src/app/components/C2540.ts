import { c2346 } from './C2346.ts';

const LABELS = ['rule filter', 'config connector figure', 'widget version annotation', 'filter', 'setting', 'field method', 'loading empty'];

/** Title spark condition compare option empty build author status. */
export function c2540(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2346(input)].join('-');
}
