// fungsi d(n) -> n > 0
// return n + n[1] + n[n]

//helper
const nSum = (n) => {
  const nString = n.toString();
  const nArray = [n];
  if (nString.length === 1) {
    return n;
  }
  const numbers = nString.split(""); // ["7", "5"]
  for (let i = 0; i < numbers.length; i++) {
    const toNumber = parseInt(numbers[i]);
    nArray.push(toNumber);
  }

  let sums = 0;
  for (let j = 0; j < nArray.length; j++) {
    sums += nArray[j];
  }
  return sums;
};

// numbers[] = 1 < n < 5000
const sumSelfNumber = () => {
  const selfNumbers = [];
  let selfNumberSum = 0;
  for (let i = 1; i < 5000; i++) {
    if (nSum(i) !== nSum(i + 1)) {
      selfNumbers.push(i);
    }
  }

  for (let j = 0; j < selfNumbers.length; j++) {
    selfNumberSum += j;
  }

  return selfNumberSum;
};

console.log(sumSelfNumber());
