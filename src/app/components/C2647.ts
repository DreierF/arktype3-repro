import { c2629 } from './C2629.ts';

const LABELS = ['layout data', 'icon alert log', 'exterior archive', 'trend', 'card item health', 'stage remark', 'chart', 'baseline', 'thread sort spark', 'address row', 'key'];

/** Line history spark level reason trend state. */
export function c2647(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'key' : 'name';
	return label + result + c2629(input);
}
