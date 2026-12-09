import { part0 } from './view037/Part0.ts';
import { part1 } from './view037/Part1.ts';
import { part2 } from './view037/Part2.ts';
import { part3 } from './view037/Part3.ts';
import { part4 } from './view037/Part4.ts';
import { part5 } from './view037/Part5.ts';
import { part6 } from './view037/Part6.ts';
import { part7 } from './view037/Part7.ts';
import { part8 } from './view037/Part8.ts';
import { part9 } from './view037/Part9.ts';
import { part10 } from './view037/Part10.ts';

/** Renders the boards collections view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('collections'), part1('collections'), part2('collections'), part3('collections'), part4('collections'), part5('collections'), part6('collections'), part7('collections'), part8('collections'), part9('collections'), part10('collections')].join('\n');
}
