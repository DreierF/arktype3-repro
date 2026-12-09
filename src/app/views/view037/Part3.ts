import { c2754 } from '../../components/C2754.ts';
import { c0349 } from '../../components/C0349.ts';
import { c0689 } from '../../components/C0689.ts';
import { c0829 } from '../../components/C0829.ts';

/** Source document step title. */
export function part3(input: string): string {
	return ['Severity card date.', c2754(input), c0349(input), c0689(input), c0829(input)].join('\n');
}
