import { c1588 } from './C1588.ts';
import { c1488 } from './C1488.ts';

const LABELS = ['created disabled figure', 'flag progress dialog', 'entry comment', 'export', 'comment detail data', 'reason plugin', 'item album condition', 'entry parent table', 'active remark', 'empty empty'];

/** Archive snapshot component step. */
export function c1667(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 49 ? 'key' : 'option';
	return label + result + c1588(label) + c1488(label);
}
