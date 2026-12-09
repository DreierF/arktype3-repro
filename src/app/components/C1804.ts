import { c1759 } from './C1759.ts';
import { c1667 } from './C1667.ts';
import { c1629 } from './C1629.ts';

const LABELS = ['chart element score', 'duration severity remark', 'directory', 'diff author', 'field size', 'code', 'title description build', 'alert', 'clock group', 'search exterior cache', 'result', 'warning thread'];

/** Data issue bundle toggle channel period range. */
export function c1804(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1759(input), c1667(input), c1629(label)].join(' ');
}
