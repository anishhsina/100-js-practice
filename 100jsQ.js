//1.Reverse a string without using built-in methods.

// function reverseString(str) {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }
//   return reversed;
// }

// console.log(reverseString("hello"));

// 2. Check if a string is a palindrome.

// function checkPalindrome(str) {
//   let strCopy = str.toLowerCase();
//   let reversed = "";
//   for (let i = strCopy.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }

//   return reversed === strCopy;
// }

// function checkPalindrome2(str) {
//   let iter = Math.ceil(str.length / 2);
//   let i = 0;
//   while (iter) {
//     if (str[i] === str[str.length - i - 1]) {
//     } else {
//       return false;
//     }
//     iter--;
//     i++;
//   }
//   return true;
// }

// console.log(checkPalindrome2("hjh"));

// 3. Find the factorial of a number (recursion + loop versions).

// by recurcion

// function findFactorial(num) {
//   if (num == 0 || num == 1) return 1;
//   else return num * findFactorial(num - 1);
// }

// console.log(findFactorial(5));

// by loop

// function findFactorial2(num) {
//   if (num == 0 || num == 1) {
//     return 1;
//   } else {
//     let result = 1;
//     for (let i = 2; i <= num; i++) {
//       result *= i;
//     }
//     return result;
//   }
// }

// console.log(findFactorial2(7));

// 4. Find the largest number in an array.

// 5. Remove duplicates from an array.

// let arr = [1, 2, 3, 4, 4, 5, 6, 1, 7];

// M-1 (manually)

// function removeDuplicate(arr) {
//   let uniqueArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (!uniqueArr.includes(arr[i])) {
//       uniqueArr.push(arr[i]);
//     }
//   }
//   return uniqueArr;
// }

// console.log(removeDuplicate(arr));

// M-2 (using SET)

// let unique = [...new Set(arr)];
// console.log(unique);

// M-3 (by use of filter and indexOf)

// function removeDuplicate(arr) {
//   return arr.filter((item, index) => arr.indexOf(item) === index);
// }

// console.log(removeDuplicate(arr));

// 6. Flatten a nested array (without flat() method).

let arr = [1, [2, [3, [4]], 5], 6];


let result = [];

function getArray(arr){
    if(arr)
}