import { c1753 } from './C1753.ts';
import { c1778 } from './C1778.ts';

const LABELS = ['profile info created', 'origin detail', 'profile pattern address', 'option'];

/** Record config card expand. */
export function c1875(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 24 ? 'panel' : 'release';
	return label + result + c1753(input) + c1778(label);
}
