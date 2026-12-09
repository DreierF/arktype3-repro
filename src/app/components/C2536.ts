import { c2514 } from './C2514.ts';
import { c2464 } from './C2464.ts';

const LABELS = ['result', 'build child connector', 'table cache menu', 'context', 'active', 'format added', 'severity export stage'];

/** Name task level added view address cache dependency. */
export function c2536(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2514(result.slice(1)), c2464(input)].join('/');
}
