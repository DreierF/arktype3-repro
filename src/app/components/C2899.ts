import { c2890 } from './C2890.ts';
import { c2846 } from './C2846.ts';

const LABELS = ['unit', 'sort pattern', 'size context address', 'exterior', 'warning folder', 'path', 'data', 'document export caption', 'summary', 'method album added', 'party total profile', 'template progress import'];

/** Added depth level property description. */
export function c2899(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'unit' : 'archive';
	return label + result + c2890(label) + c2846(result);
}
