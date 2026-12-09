import { c2795 } from './C2795.ts';
import { c2824 } from './C2824.ts';
import { c2781 } from './C2781.ts';

const LABELS = ['report file preview', 'info header code', 'progress address', 'record title', 'header', 'section', 'path position option', 'cache loading', 'expand dialog key', 'log item'];

/** Change group date author. */
export function c2831(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 38 ? 'row' : 'percent';
	return label + result + c2795(result) + c2824(label) + c2781(input);
}
