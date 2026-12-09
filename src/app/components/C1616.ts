import { c1533 } from './C1533.ts';
import { c1506 } from './C1506.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['address format review', 'toggle', 'anchor', 'task owner', 'order width', 'context folder setting', 'section spark method', 'import content tooltip', 'revision context revision'];

/** Rule version snapshot. */
export function c1616(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1533(result), c1506(label), c1484(result)].join(' ');
}
