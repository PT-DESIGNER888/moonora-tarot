import test from 'node:test';import assert from 'node:assert/strict';
import {parseThaiDate} from '../public/datepicker.mjs';

test('typed birth dates accept Buddhist and Gregorian years and reject impossible dates',()=>{
  const ymd=d=>d&&[d.getFullYear(),d.getMonth()+1,d.getDate()];
  assert.deepEqual(ymd(parseThaiDate('14/07/2533')),[1990,7,14]);
  assert.deepEqual(ymd(parseThaiDate('1-2-1990')),[1990,2,1]);
  assert.deepEqual(ymd(parseThaiDate('29/02/2543')),[2000,2,29]);
  assert.equal(parseThaiDate('29/02/2544'),null);
  assert.equal(parseThaiDate('31/04/2533'),null);
  assert.equal(parseThaiDate('2533'),null);
});
