import { c0433 } from './C0433.ts';
import { c0350 } from './C0350.ts';

const LABELS = ['width path health', 'row stage clock', 'meter method', 'origin button label', 'panel release', 'condition', 'header owner', 'selection target', 'token log remark'];

/** Type description exterior option spark format. */
export function c0512(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0433(label), c0350(input)].join(': ');
}
