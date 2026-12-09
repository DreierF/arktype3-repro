import { c1004 } from './C1004.ts';
import { c0879 } from './C0879.ts';

const LABELS = ['annotation event disabled', 'severity cover figure', 'chart', 'setting', 'property version method', 'line', 'parent', 'user', 'table dialog note', 'dependency document item', 'component total expand'];

/** Export canvas status option. */
export function c1079(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'summary' : 'user';
	return label + result + c1004(input) + c0879(input);
}
