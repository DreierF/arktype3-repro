import { c1744 } from './C1744.ts';
import { c1822 } from './C1822.ts';
import { c1741 } from './C1741.ts';

const LABELS = ['preview', 'parent', 'expand compare', 'asset line', 'sort search stage', 'sort', 'active', 'uptake chart hidden', 'album', 'label query', 'health'];

/** Import range time editor history category request. */
export function c1928(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1744(label), c1822(label), c1741(input)].join('-');
}
