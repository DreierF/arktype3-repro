import { c2269 } from './C2269.ts';
import { c2176 } from './C2176.ts';

const LABELS = ['level', 'widget test pattern', 'type dashboard build', 'scope update'];

/** Bundle connector item. */
export function c2332(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2269(label), c2176(result)].join(' ');
}
