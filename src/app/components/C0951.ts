import { c0896 } from './C0896.ts';
import { c0890 } from './C0890.ts';
import { c0810 } from './C0810.ts';

const LABELS = ['compare', 'error search dialog', 'summary view error', 'exterior time loading', 'note alert', 'record plugin', 'level test text', 'period width', 'scope input tag', 'caption dependency layout'];

/** Order tooltip pattern plugin uptake. */
export function c0951(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'limit' : 'trend';
	return label + result + c0896(result.slice(1)) + c0890(label) + c0810(result.slice(1));
}
