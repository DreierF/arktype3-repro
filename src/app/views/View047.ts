import { part0 } from './view047/Part0.ts';
import { part1 } from './view047/Part1.ts';
import { part2 } from './view047/Part2.ts';
import { part3 } from './view047/Part3.ts';
import { part4 } from './view047/Part4.ts';
import { part5 } from './view047/Part5.ts';
import { part6 } from './view047/Part6.ts';
import { part7 } from './view047/Part7.ts';
import { part8 } from './view047/Part8.ts';
import { part9 } from './view047/Part9.ts';
import { part10 } from './view047/Part10.ts';

/** Renders the diff map view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('map'), part1('map'), part2('map'), part3('map'), part4('map'), part5('map'), part6('map'), part7('map'), part8('map'), part9('map'), part10('map')].join('\n');
}
