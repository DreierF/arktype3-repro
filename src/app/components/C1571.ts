import { c1388 } from './C1388.ts';
import { c1561 } from './C1561.ts';
import { c1438 } from './C1438.ts';

const LABELS = ['message channel', 'action bundle', 'page', 'request anchor', 'position spark area', 'project info', 'value spark', 'anchor baseline'];

/** Compare chart role method dashboard limit test query sort. */
export function c1571(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 10 ? 'editor' : 'child';
	return label + result + c1388(result.slice(1)) + c1561(result) + c1438(result);
}
