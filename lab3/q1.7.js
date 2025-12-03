function isPalindrome(word) {
    const reversedWord = word.split('').reverse().join('');
    return word === reversedWord;
}

console.log(isPalindrome("madam"));  // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));  // false