import { c2702 } from './C2702.ts';
import { c2720 } from './C2720.ts';

const LABELS = ['content update component', 'child item name', 'content unit', 'status', 'area title session', 'meter', 'author compare pattern', 'button column channel', 'model'];

/** Toggle size entry toggle. */
export function c2740(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2702(input), c2720(label)].join(' ');
}
