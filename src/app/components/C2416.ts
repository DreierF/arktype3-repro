import { c2368 } from './C2368.ts';
import { c2249 } from './C2249.ts';

const LABELS = ['anchor item', 'sort caption method', 'duration anchor rating', 'uptake', 'child check disabled', 'channel import area', 'size view', 'code author group', 'count location spark', 'section account', 'added', 'author duration'];

/** Meter method module element review property. */
export function c2416(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2368(label), c2249(label)].join('/');
}
