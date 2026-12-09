import { c0162 } from './C0162.ts';

const LABELS = ['empty', 'session event', 'figure channel', 'limit progress', 'history menu', 'time', 'hidden profile', 'author', 'category row dialog', 'search width', 'review key'];

/** Width meter user project severity. */
export function c0195(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 41 ? 'view' : 'layout';
	return label + result + c0162(input);
}
