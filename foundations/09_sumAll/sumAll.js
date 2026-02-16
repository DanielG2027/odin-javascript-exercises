const sumAll = function(lower, higher) {
    let total = 0;
    let lowerNum = lower; let higherNum = higher;
    
    if (typeof(lower) === 'number' 
    && typeof(higher) === 'number' 
    && lower > 0 
    && higher > 0 
    && lower % 1 === 0 
    && higher % 1 === 0) {

        if (lowerNum > higherNum || higherNum < lowerNum) {
            higherNum = lower;
            lowerNum = higher;
        }
        for (let i = lowerNum; i <= higherNum; i++) {
                total += i;
            }
        return total;
    }
    else {
        return "ERROR";
    }
};


// Do not edit below this line
module.exports = sumAll;
