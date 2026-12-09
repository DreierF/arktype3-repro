import { c2142 } from './C2142.ts';

const LABELS = ['loading', 'import', 'date', 'range', 'connector card', 'snapshot', 'range user value'];

/** Filter canvas tree. */
export function c2207(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'category' : 'thread';
	return label + result + c2142(label);
}
