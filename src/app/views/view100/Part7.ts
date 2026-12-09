import { c0581 } from '../../components/C0581.ts';
import { c2586 } from '../../components/C2586.ts';
import { c2146 } from '../../components/C2146.ts';
import { c0712 } from '../../components/C0712.ts';

/** Source pattern bundle title pattern. */
export function part7(input: string): string {
	return ['Path report comment area menu chart rule description location.', c0581(input), c2586(input), c2146(input), c0712(input)].join(' ');
}
