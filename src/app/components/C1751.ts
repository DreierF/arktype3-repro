import { c1665 } from './C1665.ts';
import { c1670 } from './C1670.ts';
import { c1719 } from './C1719.ts';

const LABELS = ['badge check layout', 'type', 'link', 'message', 'info bundle count', 'warning', 'annotation uptake trend', 'version pattern', 'task line'];

/** Percent dialog parent collapse owner entry request event. */
export function c1751(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 44 ? 'snapshot' : 'component';
	return label + result + c1665(input) + c1670(input) + c1719(label);
}
