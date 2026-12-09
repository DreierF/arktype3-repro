import { c2172 } from './C2172.ts';

const LABELS = ['session', 'test clock parent', 'rating', 'toggle'];

/** Issue chart thread log created trend. */
export function c2360(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2172(result.slice(1))].join(': ');
}
