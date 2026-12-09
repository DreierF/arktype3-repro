import { c2343 } from './C2343.ts';
import { c2383 } from './C2383.ts';
import { c2306 } from './C2306.ts';

const LABELS = ['snapshot anchor', 'test session', 'cache warning account', 'height spark', 'caption rating version', 'format canvas expand', 'layout unit config', 'description', 'note server preview', 'field', 'address user style'];

/** Depth panel total event. */
export function c2476(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2343(result), c2383(input), c2306(input)].join('-');
}
