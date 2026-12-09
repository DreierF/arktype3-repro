import { c0072 } from './C0072.ts';
import { c0000 } from './C0000.ts';
import { c0068 } from './C0068.ts';

const LABELS = ['identifier pattern', 'reason pattern icon', 'log component area', 'mode', 'marker update source', 'figure test', 'empty dashboard'];

/** Limit date exterior input module. */
export function c0108(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0072(input), c0000(result.slice(1)), c0068(result)].join(' ');
}
