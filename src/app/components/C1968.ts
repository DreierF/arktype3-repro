import { c1830 } from './C1830.ts';

const LABELS = ['issue table', 'unit version', 'table component', 'unit', 'group', 'reason', 'request compare', 'connector dependency setting', 'dependency author', 'reason active'];

/** Record asset history collapse identifier. */
export function c1968(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1830(result)].join(' ');
}
