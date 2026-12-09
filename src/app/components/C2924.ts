import { c2912 } from './C2912.ts';
import { c2733 } from './C2733.ts';

const LABELS = ['group', 'created path', 'tag role', 'format detail', 'value channel branch', 'hidden selection', 'score remark active'];

/** Party type meter flag comment component unit value profile. */
export function c2924(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2912(label), c2733(result.slice(1))].join('-');
}
