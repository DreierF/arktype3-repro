import { c2191 } from './C2191.ts';

const LABELS = ['selection marker', 'message view row', 'type plugin', 'target name step', 'selection collapse report', 'directory event', 'asset score line'];

/** Uptake table scope. */
export function c2243(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 24 ? 'summary' : 'log';
	return label + result + c2191(input);
}
