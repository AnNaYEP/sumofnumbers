function sumFor(arr: number[]): number {
  let retval = 0;
  for (let i = 0; i < arr.length; i++) {
    retval += arr[i];
  }
  return retval;
}

function sumWhile(arr: number[]): number {
  let retval = 0;
  let count = 0;
  while (count < arr.length) {
    retval = retval + arr[count];
    count++;
  }
  return retval;
}

function sumRecursion(arr: number[]): number {
  let retval = arr.length;
  if (retval > 0) {
    retval = arr[0] + sumRecursion(arr.slice(1, retval));
  }
  return retval;
}

function sumTheFunctionalWay(arr: number[]): number {
  let retval = arr.reduce((a, b) => a + b, 0);

  return retval;
}


const arr = [1, 2, 3, 4];
console.log(sumFor(arr));
console.log(sumWhile(arr));
console.log(sumRecursion(arr));
console.log(sumTheFunctionalWay(arr));