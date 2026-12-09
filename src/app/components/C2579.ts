import { c2490 } from './C2490.ts';

const LABELS = ['cache path', 'node', 'layout setting channel', 'data history', 'toggle', 'test', 'width', 'loading check', 'header dependency cache', 'section compare rule'];

/** Diff action diff query rule button log toggle. */
export function c2579(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'tooltip' : 'score';
	return label + result + c2490(label);
}
