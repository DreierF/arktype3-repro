import { c1487 } from './C1487.ts';
import { c1515 } from './C1515.ts';

const LABELS = ['version count', 'list entry', 'key panel severity', 'size', 'path entry time', 'step severity', 'status action', 'status release list', 'dashboard category', 'comment count', 'node'];

/** Archive data profile condition tooltip revision list change thread. */
export function c1631(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 26 ? 'width' : 'context';
	return label + result + c1487(result.slice(1)) + c1515(result);
}
