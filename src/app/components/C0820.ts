import { c0779 } from './C0779.ts';
import { c0754 } from './C0754.ts';
import { c0685 } from './C0685.ts';

const LABELS = ['tree line change', 'code height', 'album', 'line height', 'module disabled issue', 'warning stage group', 'style', 'step', 'compare token label', 'tooltip reason issue', 'stage percent tag'];

/** Error channel preview order group owner badge. */
export function c0820(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0779(input), c0754(input), c0685(result)].join('-');
}
