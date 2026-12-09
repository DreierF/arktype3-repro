import { c2423 } from './C2423.ts';
import { c2381 } from './C2381.ts';
import { c2320 } from './C2320.ts';

const LABELS = ['list document area', 'revision link panel', 'title duration category', 'setting', 'exterior import model', 'name', 'created file'];

/** Order channel row. */
export function c2503(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 18 ? 'figure' : 'option';
	return label + result + c2423(label) + c2381(input) + c2320(result);
}
