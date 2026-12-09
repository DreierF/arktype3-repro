import { c0401 } from './C0401.ts';
import { c0420 } from './C0420.ts';

const LABELS = ['export period format', 'source canvas', 'view value button', 'area cover tooltip', 'alert line', 'meter', 'depth context', 'line folder', 'request owner'];

/** Issue action value import added total annotation link. */
export function c0571(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'role' : 'default';
	return label + result + c0401(input) + c0420(result.slice(1));
}
