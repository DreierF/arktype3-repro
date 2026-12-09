import { c1643 } from './C1643.ts';
import { c1679 } from './C1679.ts';
import { c1557 } from './C1557.ts';

const LABELS = ['role score child', 'node', 'loading active', 'archive import'];

/** Description row range result limit. */
export function c1711(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'unit' : 'folder';
	return label + result + c1643(result) + c1679(result) + c1557(input);
}
