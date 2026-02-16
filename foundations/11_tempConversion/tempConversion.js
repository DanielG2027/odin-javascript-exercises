const convertToCelsius = function(temp) {
  const toCelsius = ((temp - 32)/(9/5)); 
  return Math.round(toCelsius * 10) / 10;
};

const convertToFahrenheit = function(temp) {
  const toFahrenheit = ((temp * (9/5)) + 32);
  return Math.round(toFahrenheit * 10) / 10;
 
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
