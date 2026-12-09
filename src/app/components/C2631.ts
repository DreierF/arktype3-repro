import { c2553 } from './C2553.ts';
import { c2592 } from './C2592.ts';

const LABELS = ['identifier tag disabled', 'icon', 'connector plugin', 'summary archive', 'spark sort badge', 'chart import'];

/** Marker project widget. */
export function c2631(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 37 ? 'description' : 'action';
	return label + result + c2553(label) + c2592(result.slice(1));
}
