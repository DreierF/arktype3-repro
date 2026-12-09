import { c0694 } from '../../components/C0694.ts';
import { c0609 } from '../../components/C0609.ts';

/** Document detail search meter filter status message. */
export function part5(input: string): string {
	return ['Preview archive alert group active sort.', c0694(input), c0609(input)].join(' ');
}
