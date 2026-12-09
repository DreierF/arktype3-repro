import { c1680 } from './C1680.ts';
import { c1649 } from './C1649.ts';

const LABELS = ['added count', 'path label revision', 'test target', 'view status parent', 'depth position reason', 'severity branch', 'value cover', 'section trend', 'module section'];

/** Score created context version entry. */
export function c1744(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1680(input), c1649(label)].join(': ');
}
