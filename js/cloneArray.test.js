const cloneArray = require('./cloneArray')

test('properly clones array', () => {
    const array = [1, 2, 3]; 
    expect(cloneArray(array)).toEqual(array); // the arrays have the same structure, but can have different number order  
    expect(cloneArray(array)).not.toBe(array); // the arrays are not the same array, one is a clone 

})