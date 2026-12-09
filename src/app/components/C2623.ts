import { c2593 } from './C2593.ts';

const LABELS = ['content', 'log entry config', 'panel sort issue', 'area event folder', 'source directory', 'menu log comment', 'selection', 'expand alert step', 'score', 'line config item'];

/** Chart archive component. */
export function c2623(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'thread' : 'dependency';
	return label + result + c2593(result.slice(1));
}
