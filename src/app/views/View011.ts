import { part0 } from './view011/Part0.ts';
import { part1 } from './view011/Part1.ts';
import { part2 } from './view011/Part2.ts';
import { part3 } from './view011/Part3.ts';
import { part4 } from './view011/Part4.ts';
import { part5 } from './view011/Part5.ts';
import { part6 } from './view011/Part6.ts';
import { part7 } from './view011/Part7.ts';
import { part8 } from './view011/Part8.ts';
import { part9 } from './view011/Part9.ts';
import { part10 } from './view011/Part10.ts';

/** Renders the admin roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('roles'), part1('roles'), part2('roles'), part3('roles'), part4('roles'), part5('roles'), part6('roles'), part7('roles'), part8('roles'), part9('roles'), part10('roles')].join('\n');
}
