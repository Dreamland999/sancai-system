export const formatPercent = (value) => {
  const number = Number(value);
  if (Number.isNaN(number)) {
    return "0%";
  }

  const percent = number > 1 ? number : number * 100;
  return `${Math.round(percent)}%`;
};

export const formatScore = (value) => {
  const number = Number(value);
  if (Number.isNaN(number)) {
    return "0.00";
  }

  return number.toFixed(2);
};
