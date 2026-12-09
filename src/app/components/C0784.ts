import { c0766 } from './C0766.ts';
import { c0731 } from './C0731.ts';

const LABELS = ['list', 'flag dashboard project', 'tag', 'dashboard line', 'exterior check'];

/** Export parent setting document setting entry header dialog author. */
export function c0784(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0766(label), c0731(result.slice(1))].join('/');
}
