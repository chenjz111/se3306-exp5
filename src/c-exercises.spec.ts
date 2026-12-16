import {describe,it,expect} from 'vitest';import {c1,c2,c3,c4,c5} from './c-exercises';
describe('C1–C5 corrected exercises',()=>{
 it('C1 valid union member',()=>expect(c1()).toBe('done'));
 it('C2 number argument',()=>expect(c2()).toBe(4));
 it('C3 title field',()=>expect(c3()).toBe('让子弹飞'));
 it('C4 unwrap ref in script',()=>expect(c4([{id:1,title:'x',year:2025,rating:8,watched:false}])).toBe(1));
 it('C5 null, malformed JSON, wrong element type and valid data',()=>{for(const raw of [null,'not json','{}','[1,"2"]'])expect(c5(raw)).toEqual([]);expect(c5('[1,2,3]')).toEqual([1,2,3])});
});