import { c1723 } from './C1723.ts';
import { c1664 } from './C1664.ts';
import { c1628 } from './C1628.ts';

const LABELS = ['widget', 'record', 'content category time', 'link', 'detail empty', 'description summary trend', 'cover unit source'];

/** Info list child chart section collapse. */
export function c1771(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'task' : 'marker';
	return label + result + c1723(label) + c1664(result) + c1628(input);
}
