import { c0452 } from './C0452.ts';
import { c0510 } from './C0510.ts';

const LABELS = ['search', 'anchor total reason', 'summary option owner', 'limit address property', 'condition', 'channel info count', 'header', 'asset', 'name filter', 'cover order entry', 'canvas sort'];

/** Language disabled request trend icon profile caption. */
export function c0580(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0452(result), c0510(input)].join('/');
}
