import { c0227 } from './C0227.ts';

const LABELS = ['file width', 'event', 'row property', 'exterior', 'language', 'connector', 'request', 'uptake info', 'header bundle', 'language', 'marker issue', 'chart score context'];

/** Time path origin sort. */
export function c0427(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'clock' : 'name';
	return label + result + c0227(result);
}
