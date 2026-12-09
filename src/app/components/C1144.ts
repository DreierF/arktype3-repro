import { c0995 } from './C0995.ts';
import { c1064 } from './C1064.ts';
import { c1128 } from './C1128.ts';

const LABELS = ['header', 'entry user clock', 'percent', 'party', 'flag row', 'review message', 'session address', 'button width author'];

/** Label reason component preview toggle group severity step build. */
export function c1144(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0995(result.slice(1)), c1064(input), c1128(label)].join('-');
}
