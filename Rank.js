function highestRank(arr) {
  let count = {};

  for (let num of arr) {
    if (count[num]) {
      count[num]++;
    } else {
      count[num] = 1;
    }
  }

  let highestCount = 0;
  let result = 0;

  for (let num in count) {
    if (count[num] > highestCount) {
      highestCount = count[num];
      result = Number(num);
    } else if (count[num] === highestCount && Number(num) > result) {
      result = Number(num);
    }
  }

  return result;
}