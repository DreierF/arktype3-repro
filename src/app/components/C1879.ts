import { c1705 } from './C1705.ts';
import { c1741 } from './C1741.ts';

const LABELS = ['panel added action', 'progress', 'source channel', 'style detail rule', 'reason'];

/** Widget text expand. */
export function c1879(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'line' : 'folder';
	return label + result + c1705(result) + c1741(result);
}
