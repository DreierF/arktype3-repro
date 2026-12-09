import { c0709 } from './C0709.ts';
import { c0751 } from './C0751.ts';
import { c0770 } from './C0770.ts';

const LABELS = ['collapse build', 'update header', 'hidden anchor', 'document'];

/** Detail result template height export category author hidden flag. */
export function c0832(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0709(label), c0751(input), c0770(input)].join(' ');
}
