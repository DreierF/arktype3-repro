import { c2187 } from './C2187.ts';
import { c2147 } from './C2147.ts';
import { c2218 } from './C2218.ts';

const LABELS = ['order', 'connector remark column', 'language', 'format type', 'model party row', 'update format', 'style level'];

/** Chart project error group. */
export function c2231(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'archive' : 'stage';
	return label + result + c2187(result.slice(1)) + c2147(label) + c2218(input);
}
