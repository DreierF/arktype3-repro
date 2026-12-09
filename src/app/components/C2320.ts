import { c2207 } from './C2207.ts';
import { c2180 } from './C2180.ts';
import { c2220 } from './C2220.ts';

const LABELS = ['folder export address', 'archive uptake', 'cache list', 'layout', 'request', 'plugin update setting', 'note comment', 'source baseline', 'path progress'];

/** Value check button remark key update. */
export function c2320(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2207(result.slice(1)), c2180(result.slice(1)), c2220(result)].join('/');
}
