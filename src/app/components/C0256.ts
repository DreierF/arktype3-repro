import { c0142 } from './C0142.ts';

const LABELS = ['search clock', 'level', 'report field preview', 'caption chart uptake', 'name note width', 'log time thread', 'revision', 'document', 'summary duration content', 'time error folder', 'header message'];

/** Input alert dependency tooltip. */
export function c0256(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0142(label)].join(': ');
}
