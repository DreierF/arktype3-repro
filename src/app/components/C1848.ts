import { c1695 } from './C1695.ts';
import { c1721 } from './C1721.ts';
import { c1805 } from './C1805.ts';

const LABELS = ['duration', 'unit', 'tooltip config branch', 'icon index', 'column tree dialog', 'card archive component', 'tag', 'query panel', 'count event', 'baseline pattern state', 'anchor parent height'];

/** Import hidden caption section import search album channel context. */
export function c1848(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1695(label), c1721(label), c1805(result.slice(1))].join(': ');
}
