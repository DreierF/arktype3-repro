import { c2200 } from './C2200.ts';
import { c2168 } from './C2168.ts';

const LABELS = ['dependency', 'dashboard reason change', 'position tree category', 'sort', 'link source warning', 'uptake', 'index', 'level'];

/** Label clock date stage text option node. */
export function c2347(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'version' : 'party';
	return label + result + c2200(result) + c2168(label);
}
