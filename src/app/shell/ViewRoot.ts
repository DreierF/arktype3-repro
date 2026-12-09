import { c2999 } from '../components/C2999.ts';
import { c2996 } from '../components/C2996.ts';
import { c2993 } from '../components/C2993.ts';
import { c2990 } from '../components/C2990.ts';
import { c2987 } from '../components/C2987.ts';
import { c2984 } from '../components/C2984.ts';
import { c2981 } from '../components/C2981.ts';
import { c2978 } from '../components/C2978.ts';
import { c2975 } from '../components/C2975.ts';
import { c2972 } from '../components/C2972.ts';
import { c2969 } from '../components/C2969.ts';
import { c2966 } from '../components/C2966.ts';
import { c2963 } from '../components/C2963.ts';
import { c2960 } from '../components/C2960.ts';
import { c2957 } from '../components/C2957.ts';
import { c2954 } from '../components/C2954.ts';
import { c2951 } from '../components/C2951.ts';
import { c2948 } from '../components/C2948.ts';
import { c2945 } from '../components/C2945.ts';
import { c2942 } from '../components/C2942.ts';
import { c2939 } from '../components/C2939.ts';
import { c2936 } from '../components/C2936.ts';
import { c2933 } from '../components/C2933.ts';
import { c2930 } from '../components/C2930.ts';
import { c2927 } from '../components/C2927.ts';
import { c2924 } from '../components/C2924.ts';
import { c2921 } from '../components/C2921.ts';
import { c2918 } from '../components/C2918.ts';
import { c2915 } from '../components/C2915.ts';
import { c2912 } from '../components/C2912.ts';
import { c2909 } from '../components/C2909.ts';
import { c2906 } from '../components/C2906.ts';
import { c2903 } from '../components/C2903.ts';
import { c2900 } from '../components/C2900.ts';
import { c2897 } from '../components/C2897.ts';
import { c2894 } from '../components/C2894.ts';
import { c2891 } from '../components/C2891.ts';
import { c2888 } from '../components/C2888.ts';
import { c2885 } from '../components/C2885.ts';
import { c2882 } from '../components/C2882.ts';
import { VIEWS } from './navigation.ts';

/** Renders the shell around a view and then the view itself. */
export async function renderView(element: HTMLElement, load: () => Promise<unknown>): Promise<void> {
	element.dataset.shell = [c2999('shell'), c2996('shell'), c2993('shell'), c2990('shell'), c2987('shell'), c2984('shell'), c2981('shell'), c2978('shell'), c2975('shell'), c2972('shell'), c2969('shell'), c2966('shell'), c2963('shell'), c2960('shell'), c2957('shell'), c2954('shell'), c2951('shell'), c2948('shell'), c2945('shell'), c2942('shell'), c2939('shell'), c2936('shell'), c2933('shell'), c2930('shell'), c2927('shell'), c2924('shell'), c2921('shell'), c2918('shell'), c2915('shell'), c2912('shell'), c2909('shell'), c2906('shell'), c2903('shell'), c2900('shell'), c2897('shell'), c2894('shell'), c2891('shell'), c2888('shell'), c2885('shell'), c2882('shell')].join('');
	const module = (await load()) as { default: (element: HTMLElement) => void };
	module.default(element);
}

/** Loads the view of a menu entry ahead of time. */
export function prefetchView(name: string): void {
	void VIEWS[name]?.();
}
