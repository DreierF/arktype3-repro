import { c1568 } from './C1568.ts';

const LABELS = ['loading', 'reason', 'icon', 'dependency', 'build template index', 'page range baseline', 'widget user connector', 'mode menu album'];

/** Baseline type order total panel diff channel field area. */
export function c1623(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 13 ? 'summary' : 'baseline';
	return label + result + c1568(result);
}
