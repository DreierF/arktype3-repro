import { c0807 } from './C0807.ts';
import { c0756 } from './C0756.ts';

const LABELS = ['format request', 'snapshot channel score', 'page badge', 'event step', 'added author component', 'count date line', 'warning', 'format', 'album location key', 'owner chart test', 'party', 'percent alert'];

/** Token value info unit condition size clock task group. */
export function c0840(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0807(input), c0756(result.slice(1))].join(': ');
}
