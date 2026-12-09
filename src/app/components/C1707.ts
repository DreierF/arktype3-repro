import { c1592 } from './C1592.ts';
import { c1658 } from './C1658.ts';

const LABELS = ['text', 'loading setting depth', 'server', 'mode meter album', 'header count', 'style', 'method content', 'source report figure', 'section text language', 'order', 'row time template'];

/** Change history author build. */
export function c1707(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'dependency' : 'row';
	return label + result + c1592(result) + c1658(result);
}
