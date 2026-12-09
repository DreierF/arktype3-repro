import { c1195 } from './C1195.ts';
import { c1094 } from './C1094.ts';

const LABELS = ['height spark panel', 'type scope', 'warning context', 'time link', 'card'];

/** Location link area module flag height plugin token unit. */
export function c1271(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'code' : 'option';
	return label + result + c1195(result) + c1094(result.slice(1));
}
