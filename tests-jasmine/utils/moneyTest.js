import {formatCurrency} from '../../script/utils/money.js';

describe('test suite: formatCurrency', () => {
    it('converts cents into dollars', () => {
        expect(formatCurrency(2095)).toEqual('209.50');
    });
    it('work with 0', () => {
        expect(formatCurrency(0)).toEqual('0.00');
    });
    
});

