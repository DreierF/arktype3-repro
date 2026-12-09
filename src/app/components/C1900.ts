import { c1895 } from './C1895.ts';
import { c1897 } from './C1897.ts';

const LABELS = ['time disabled', 'identifier uptake description', 'hidden duration', 'active condition', 'key info', 'name', 'style column loading', 'server', 'target tree', 'score item'];

/** Loading parent module config line page. */
export function c1900(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1895(input), c1897(label)].join('/');
}
