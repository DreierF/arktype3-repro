import { c1159 } from './C1159.ts';
import { c1313 } from './C1313.ts';

const LABELS = ['flag group', 'log', 'time added clock', 'sort', 'node button', 'note remark', 'tree height', 'selection baseline duration'];

/** Flag album user empty entry trend directory. */
export function c1343(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 43 ? 'test' : 'total';
	return label + result + c1159(label) + c1313(result.slice(1));
}
