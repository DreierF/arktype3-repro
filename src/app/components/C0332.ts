import { c0155 } from './C0155.ts';
import { c0220 } from './C0220.ts';
import { c0158 } from './C0158.ts';

const LABELS = ['panel', 'change header', 'directory tooltip panel', 'thread account album', 'setting thread stage', 'type sort loading', 'stage context detail', 'format snapshot', 'request mode', 'unit condition'];

/** Category group config role note percent reason range. */
export function c0332(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0155(result.slice(1)), c0220(label), c0158(result)].join(' ');
}
