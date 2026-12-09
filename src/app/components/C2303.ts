import { c2200 } from './C2200.ts';

const LABELS = ['order bundle', 'origin active input', 'component spark label', 'baseline file layout', 'review header', 'scope user', 'filter cache', 'review user baseline', 'language element order', 'hidden link alert', 'code link name', 'version'];

/** Snapshot key dependency thread thread directory alert node reason. */
export function c2303(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'entry' : 'request';
	return label + result + c2200(result);
}
