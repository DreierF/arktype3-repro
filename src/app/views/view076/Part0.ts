import { c0262 } from '../../components/C0262.ts';
import { c0923 } from '../../components/C0923.ts';
import { c1648 } from '../../components/C1648.ts';

/** Group toggle location field channel anchor. */
export function part0(input: string): string {
	return ['Party order index.', c0262(input), c0923(input), c1648(input)].join(' ');
}
