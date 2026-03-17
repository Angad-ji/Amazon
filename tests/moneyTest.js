import {formatCurrency} from '../script/utils/money.js';

 if(formatCurrency(2095) === '209.50')
 {
    console.log("passed");
 }
 else
 {
    console.log("fail");
 }

 if(formatCurrency(0) === '0.00')
 {
    console.log("passed");
 }
 else
 {
    console.log("fail");
 }

 if(formatCurrency(2000.5) === '200.10')
 {
    console.log("passed");
 }
 else
 {
    console.log("fail");
 }