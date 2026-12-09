import { c0141 } from './C0141.ts';
import { c0153 } from './C0153.ts';

const LABELS = ['connector marker', 'action parent channel', 'record', 'token position', 'record', 'file error profile', 'search note', 'active owner caption', 'entry summary'];

/** Tag result duration. */
export function c0228(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0141(result.slice(1)), c0153(input)].join(' ');
}
