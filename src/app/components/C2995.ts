import { c2876 } from './C2876.ts';
import { c2848 } from './C2848.ts';
import { c2812 } from './C2812.ts';

const LABELS = ['clock author', 'context layout', 'step info', 'result', 'period'];

/** Remark location detail update model summary server. */
export function c2995(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 45 ? 'task' : 'button';
	return label + result + c2876(input) + c2848(result.slice(1)) + c2812(label);
}
