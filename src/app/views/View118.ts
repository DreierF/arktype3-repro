import { part0 } from './view118/Part0.ts';
import { part1 } from './view118/Part1.ts';
import { part2 } from './view118/Part2.ts';
import { part3 } from './view118/Part3.ts';
import { part4 } from './view118/Part4.ts';
import { part5 } from './view118/Part5.ts';
import { part6 } from './view118/Part6.ts';
import { part7 } from './view118/Part7.ts';
import { part8 } from './view118/Part8.ts';
import { part9 } from './view118/Part9.ts';
import { part10 } from './view118/Part10.ts';
import { part11 } from './view118/Part11.ts';

/** Renders the system health view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('health'), part1('health'), part2('health'), part3('health'), part4('health'), part5('health'), part6('health'), part7('health'), part8('health'), part9('health'), part10('health'), part11('health')].join('\n');
}
