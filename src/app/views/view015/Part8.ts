import { c0807 } from '../../components/C0807.ts';
import { c1968 } from '../../components/C1968.ts';

/** Target export pattern. */
export function part8(input: string): string {
	return ['Node unit template duration name update severity.', c0807(input), c1968(input)].join('\n');
}
