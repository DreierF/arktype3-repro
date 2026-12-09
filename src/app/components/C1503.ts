import { c1356 } from './C1356.ts';

const LABELS = ['asset status connector', 'action import', 'view role export', 'value parent input', 'format'];

/** Section remark cover. */
export function c1503(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 32 ? 'status' : 'table';
	return label + result + c1356(result);
}
