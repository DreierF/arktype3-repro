import { c1358 } from './C1358.ts';

const LABELS = ['flag', 'count range', 'time anchor', 'caption task album', 'figure period', 'total name origin', 'test toggle user'];

/** File profile element remark format caption. */
export function c1363(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 36 ? 'log' : 'connector';
	return label + result + c1358(result);
}
