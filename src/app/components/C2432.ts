import { c2268 } from './C2268.ts';
import { c2265 } from './C2265.ts';

const LABELS = ['filter', 'change rule warning', 'uptake tooltip', 'reason origin baseline', 'query baseline folder', 'status', 'width', 'table'];

/** Setting trend bundle. */
export function c2432(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2268(result), c2265(result.slice(1))].join('/');
}
