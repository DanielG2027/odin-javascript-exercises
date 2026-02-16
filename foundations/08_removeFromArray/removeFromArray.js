 const removeFromArray = function (arr, ...args){
    let newArray = arr.slice();
    let result = newArray.filter((item) => !args.includes(item));
    return result;
};

// Do not edit below this line
module.exports = removeFromArray;
