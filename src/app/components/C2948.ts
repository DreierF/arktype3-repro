import { c2906 } from './C2906.ts';
import { c2849 } from './C2849.ts';

const LABELS = ['target', 'component import', 'input severity dialog', 'annotation', 'message cover server', 'field', 'token expand config', 'error annotation key', 'path export', 'mode'];

/** Flag created node anchor check mode limit query. */
export function c2948(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2906(label), c2849(result.slice(1))].join('/');
}
