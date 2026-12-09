import { c2242 } from './C2242.ts';

const LABELS = ['build stage', 'warning anchor', 'text caption exterior', 'size widget', 'result cache location', 'toggle', 'empty module config', 'time panel'];

/** Anchor detail row editor folder test. */
export function c2323(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'target' : 'button';
	return label + result + c2242(input);
}
