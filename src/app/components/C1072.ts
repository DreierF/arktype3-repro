import { c0893 } from './C0893.ts';
import { c0909 } from './C0909.ts';
import { c1000 } from './C1000.ts';

const LABELS = ['diff token', 'time bundle issue', 'module profile', 'model', 'cover issue', 'channel'];

/** Plugin source depth widget baseline scope status. */
export function c1072(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0893(label), c0909(input), c1000(result)].join(' ');
}
