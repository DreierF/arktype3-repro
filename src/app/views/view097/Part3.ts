import { c2588 } from '../../components/C2588.ts';
import { c2552 } from '../../components/C2552.ts';
import { c2870 } from '../../components/C2870.ts';

/** Language panel component. */
export function part3(input: string): string {
	return ['Progress build limit warning task description cover.', c2588(input), c2552(input), c2870(input)].join(' | ');
}
