import { c0964 } from './C0964.ts';
import { c0833 } from './C0833.ts';

const LABELS = ['description', 'file', 'channel', 'component', 'annotation', 'element empty entry'];

/** Chart location session item token parent test time path. */
export function c1031(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 44 ? 'added' : 'flag';
	return label + result + c0964(result) + c0833(input);
}
