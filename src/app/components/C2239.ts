import { c2153 } from './C2153.ts';

const LABELS = ['history width', 'note comment group', 'alert', 'target revision', 'record trend marker', 'trend step', 'header', 'label', 'state label update'];

/** Thread anchor field row order added component. */
export function c2239(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'time' : 'result';
	return label + result + c2153(label);
}
