import { c1439 } from './C1439.ts';
import { c1464 } from './C1464.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['project query field', 'test status', 'error', 'empty alert limit', 'view reason owner', 'height expand', 'height item dashboard', 'check date node', 'check', 'request location directory'];

/** Role exterior history connector format annotation check header token. */
export function c1564(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1439(input), c1464(label), c1484(result)].join('/');
}
