import { c2424 } from './C2424.ts';
import { c2283 } from './C2283.ts';

const LABELS = ['table header expand', 'element location', 'column document', 'account info', 'range flag hidden', 'session anchor history', 'category'];

/** List badge model option code owner total config setting. */
export function c2439(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 43 ? 'link' : 'caption';
	return label + result + c2424(label) + c2283(result.slice(1));
}
