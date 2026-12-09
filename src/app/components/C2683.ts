import { c2614 } from './C2614.ts';
import { c2632 } from './C2632.ts';

const LABELS = ['asset document component', 'text message', 'annotation anchor type', 'query item'];

/** Record folder hidden line name profile child code figure. */
export function c2683(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'unit' : 'duration';
	return label + result + c2614(input) + c2632(input);
}
