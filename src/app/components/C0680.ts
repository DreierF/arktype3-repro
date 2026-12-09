import { c0649 } from './C0649.ts';
import { c0604 } from './C0604.ts';

const LABELS = ['table method index', 'info tag model', 'context cover', 'tooltip rating info'];

/** Label status order rating comment branch link duration. */
export function c0680(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0649(result), c0604(result)].join('/');
}
