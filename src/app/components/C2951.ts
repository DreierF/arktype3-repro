import { c2780 } from './C2780.ts';
import { c2864 } from './C2864.ts';

const LABELS = ['panel', 'hidden alert folder', 'type name unit', 'annotation', 'check', 'step revision version', 'snapshot change'];

/** Input pattern warning event type item branch user. */
export function c2951(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'health' : 'widget';
	return label + result + c2780(result.slice(1)) + c2864(result.slice(1));
}
