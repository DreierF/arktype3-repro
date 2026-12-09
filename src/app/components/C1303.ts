import { c1105 } from './C1105.ts';
import { c1200 } from './C1200.ts';

const LABELS = ['area', 'dependency text', 'location panel party', 'server record', 'compare content', 'collapse', 'plugin trend', 'alert'];

/** Pattern field group asset query filter. */
export function c1303(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 11 ? 'history' : 'option';
	return label + result + c1105(input) + c1200(label);
}
