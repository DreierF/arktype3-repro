import { c0218 } from './C0218.ts';
import { c0245 } from './C0245.ts';

const LABELS = ['warning value', 'clock size path', 'trend view', 'owner reason', 'panel cover', 'level progress width', 'reason annotation', 'bundle event', 'request annotation', 'task update'];

/** Comment cache owner score language context task. */
export function c0412(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0218(label), c0245(result.slice(1))].join('-');
}
