import { c2705 } from './C2705.ts';
import { c2851 } from './C2851.ts';

const LABELS = ['event', 'uptake model', 'page', 'record expand'];

/** Result status file tree score node. */
export function c2876(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2705(result), c2851(input)].join('-');
}
