import { c1621 } from './C1621.ts';
import { c1604 } from './C1604.ts';

const LABELS = ['release version duration', 'project', 'component total', 'result session value'];

/** Percent node record link. */
export function c1803(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 27 ? 'dependency' : 'section';
	return label + result + c1621(input) + c1604(label);
}
