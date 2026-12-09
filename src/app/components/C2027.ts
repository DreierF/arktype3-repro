import { c1959 } from './C1959.ts';

const LABELS = ['time chart channel', 'field', 'step health', 'query file mode', 'widget reason action', 'disabled parent', 'section thread area', 'stage summary tag', 'content percent trend'];

/** Config history canvas width. */
export function c2027(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'template' : 'event';
	return label + result + c1959(label);
}
