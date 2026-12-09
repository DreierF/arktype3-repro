import { c0213 } from '../../components/C0213.ts';
import { c0557 } from '../../components/C0557.ts';
import { c0306 } from '../../components/C0306.ts';

/** Content depth meter. */
export function part4(input: string): string {
	return ['Build type project.', c0213(input), c0557(input), c0306(input)].join('\n');
}
