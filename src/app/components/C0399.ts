import { c0336 } from './C0336.ts';
import { c0397 } from './C0397.ts';

const LABELS = ['parent import', 'note source text', 'button request', 'import header component', 'loading', 'document', 'result active', 'header caption', 'page setting'];

/** Component section warning change. */
export function c0399(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'option' : 'total';
	return label + result + c0336(result.slice(1)) + c0397(label);
}
