import { c0315 } from './C0315.ts';
import { c0404 } from './C0404.ts';

const LABELS = ['row summary', 'element', 'trend report identifier', 'channel', 'spark added', 'header tag', 'dashboard parent', 'depth revision trend', 'width context', 'added', 'line', 'trend status'];

/** Annotation category item state. */
export function c0419(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 36 ? 'label' : 'release';
	return label + result + c0315(label) + c0404(input);
}
