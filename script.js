const checkBtn = document.getElementById('check-btn');
const textInput = document.getElementById('text-input');
const divResult = document.getElementById('result');

checkBtn.addEventListener('click', () => {
    const str = textInput.value;

    if (str === '') {
        alert("Please input a value");
        return;
    }

    isPalindrome(str);
});

const removeNonAlphanumericCharactersAndToLowerCase = (str) => {
    return str.replace(/[^a-zA-Z0-9/s]+/g, '').toLowerCase();
}

const isPalindrome = (str) => {
    const cleanStr = removeNonAlphanumericCharactersAndToLowerCase(str);
    const reversedArray = cleanStr.split('').reverse().join('');

    divResult.textContent = cleanStr === reversedArray ? `${str} is a palindrome` : `${str} is not a palindrome`;
}