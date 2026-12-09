import { c1670 } from './C1670.ts';
import { c1563 } from './C1563.ts';
import { c1616 } from './C1616.ts';

const LABELS = ['column', 'origin', 'flag', 'address cache dialog', 'log report', 'width', 'release record level', 'collapse', 'test', 'record area toggle', 'button comment', 'history'];

/** Period expand child baseline. */
export function c1679(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 14 ? 'config' : 'total';
	return label + result + c1670(label) + c1563(result) + c1616(label);
}
