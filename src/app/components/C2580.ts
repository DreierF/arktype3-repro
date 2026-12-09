import { c2381 } from './C2381.ts';
import { c2425 } from './C2425.ts';
import { c2576 } from './C2576.ts';

const LABELS = ['reason setting version', 'config', 'empty type summary', 'tag trend', 'request health author', 'component'];

/** Tag toggle tag identifier score limit update. */
export function c2580(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2381(result), c2425(result.slice(1)), c2576(label)].join(': ');
}
