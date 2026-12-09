import { c0918 } from './C0918.ts';
import { c0890 } from './C0890.ts';
import { c0869 } from './C0869.ts';

const LABELS = ['rating widget', 'style', 'count', 'change level'];

/** Update view index remark. */
export function c1023(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'loading' : 'severity';
	return label + result + c0918(input) + c0890(result) + c0869(input);
}
