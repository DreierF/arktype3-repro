import { part0 } from './view012/Part0.ts';
import { part1 } from './view012/Part1.ts';
import { part2 } from './view012/Part2.ts';
import { part3 } from './view012/Part3.ts';
import { part4 } from './view012/Part4.ts';
import { part5 } from './view012/Part5.ts';
import { part6 } from './view012/Part6.ts';

/** Renders the admin role-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('role-edit'), part1('role-edit'), part2('role-edit'), part3('role-edit'), part4('role-edit'), part5('role-edit'), part6('role-edit')].join('\n');
}
