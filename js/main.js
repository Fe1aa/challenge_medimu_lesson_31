const words = ["level","banana","radar","computer","madam","window","racecar","planet","civic","orange"];

function isPalindrom(word) {
  let l = 0;
  let r = word.length - 1;

  while(l < r) {
    if(word[l] != word[r]) {
      return false;
    }
    l++;
    r--;
  }
  return true
}

function array_palindroms(array) {
  for(let word of array) {
    let is_palindrom = isPalindrom(word) ? "je palindrom" : "nije palindrom";

    console.log(word, is_palindrom);
  }
}

array_palindroms(words)