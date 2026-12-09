import { c1660 } from './C1660.ts';
import { c1724 } from './C1724.ts';
import { c1605 } from './C1605.ts';

const LABELS = ['unit', 'remark', 'context issue name', 'tree session action', 'dependency warning dashboard', 'column score setting', 'figure header count', 'card', 'dashboard group', 'unit'];

/** Figure warning model data added toggle session. */
export function c1747(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'badge' : 'badge';
	return label + result + c1660(label) + c1724(result.slice(1)) + c1605(result);
}
