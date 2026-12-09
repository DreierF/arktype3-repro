import { c1142 } from './C1142.ts';
import { c1128 } from './C1128.ts';

const LABELS = ['request version', 'health status entry', 'list', 'option template title', 'task', 'link column condition', 'preview'];

/** Method selection time scope comment context input filter total. */
export function c1204(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1142(result), c1128(result.slice(1))].join(': ');
}
