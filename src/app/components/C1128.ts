import { c1098 } from './C1098.ts';
import { c0968 } from './C0968.ts';

const LABELS = ['index message search', 'identifier task', 'log error connector', 'preview', 'pattern', 'option', 'hidden code active'];

/** Tag text template child account archive. */
export function c1128(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1098(result), c0968(input)].join('-');
}
