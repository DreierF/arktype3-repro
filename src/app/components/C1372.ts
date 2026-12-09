import { c1211 } from './C1211.ts';

const LABELS = ['task', 'thread', 'path unit data', 'level', 'document button account', 'tooltip address', 'address option', 'empty', 'tooltip stage'];

/** Model target parent layout thread. */
export function c1372(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1211(result)].join(': ');
}
