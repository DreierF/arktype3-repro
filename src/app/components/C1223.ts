import { c1180 } from './C1180.ts';
import { c1114 } from './C1114.ts';
import { c1084 } from './C1084.ts';

const LABELS = ['meter tag', 'trend', 'project expand', 'status', 'result list trend', 'source', 'option action', 'code issue range'];

/** Type report percent record area build health. */
export function c1223(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'percent' : 'position';
	return label + result + c1180(result.slice(1)) + c1114(result) + c1084(result);
}
