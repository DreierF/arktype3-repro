import { c0121 } from './C0121.ts';
import { c0125 } from './C0125.ts';
import { c0131 } from './C0131.ts';

const LABELS = ['period clock scope', 'element collapse', 'scope', 'label summary', 'remark', 'item property', 'revision'];

/** Group column node column project badge source badge name. */
export function c0191(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'marker' : 'rule';
	return label + result + c0121(result.slice(1)) + c0125(input) + c0131(input);
}
