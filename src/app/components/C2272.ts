import { c2108 } from './C2108.ts';
import { c2182 } from './C2182.ts';

const LABELS = ['state archive', 'identifier version message', 'disabled channel', 'anchor origin', 'test section health', 'pattern', 'connector card', 'record review', 'origin editor', 'chart'];

/** Action row section disabled header date range. */
export function c2272(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2108(label), c2182(result.slice(1))].join('/');
}
