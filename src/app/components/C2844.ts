import { c2769 } from './C2769.ts';
import { c2831 } from './C2831.ts';
import { c2680 } from './C2680.ts';

const LABELS = ['search', 'loading', 'bundle', 'pattern expand', 'comment', 'path', 'config', 'step session', 'title field project', 'column mode cache', 'path marker'];

/** User archive model alert collapse cover label total rule. */
export function c2844(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2769(input), c2831(label), c2680(result.slice(1))].join(': ');
}
