/**
 * Create two Date objects for two different dates and find the difference between them in milliseconds. 
 */


let date1 = new Date('2026-01-01');
let date2 = new Date('2026-01-02');
let timeDifference = date2.getTime() - date1.getTime();

console.log(timeDifference)
