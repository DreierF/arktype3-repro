import { c0559 } from './C0559.ts';
import { c0514 } from './C0514.ts';

const LABELS = ['build duration style', 'node', 'comment empty', 'report', 'icon query canvas', 'detail bundle location', 'state', 'severity item', 'note profile', 'line range'];

/** Status parent query issue reason data check menu. */
export function c0623(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 34 ? 'change' : 'input';
	return label + result + c0559(result.slice(1)) + c0514(input);
}
