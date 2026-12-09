import { c0958 } from './C0958.ts';
import { c0865 } from './C0865.ts';
import { c1008 } from './C1008.ts';

const LABELS = ['toggle module panel', 'key cache', 'meter editor group', 'caption', 'rule diff property', 'type', 'chart plugin', 'file', 'update setting rule', 'dashboard', 'version', 'title'];

/** Dialog type annotation plugin config child. */
export function c1044(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0958(result), c0865(result), c1008(label)].join(': ');
}
