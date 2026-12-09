import { c1530 } from './C1530.ts';

const LABELS = ['field issue', 'snapshot', 'label menu', 'setting scope', 'group', 'menu result', 'channel', 'period area', 'step'];

/** File note health flag comment plugin. */
export function c1652(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1530(input)].join(' ');
}
