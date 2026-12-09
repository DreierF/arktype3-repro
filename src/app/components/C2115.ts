import { c2069 } from './C2069.ts';
import { c2038 } from './C2038.ts';

const LABELS = ['test active panel', 'icon release project', 'content editor', 'title identifier', 'filter order', 'duration', 'unit', 'width rule figure', 'clock address', 'default menu range'];

/** Document import chart. */
export function c2115(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'dialog' : 'compare';
	return label + result + c2069(result.slice(1)) + c2038(input);
}
