import { c0810 } from './C0810.ts';
import { c0811 } from './C0811.ts';
import { c0621 } from './C0621.ts';

const LABELS = ['data', 'layout party', 'button', 'build', 'language plugin input', 'depth label', 'channel', 'trend'];

/** Item type session request key input percent. */
export function c0816(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0810(input), c0811(result.slice(1)), c0621(result.slice(1))].join('/');
}
