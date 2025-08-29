const data = {name:"Tina",position:"MEAN Developer"};
function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(data);
        }, 2000);
    })
}
fetchData().then((info)=>{
    console.log(info);
}).catch((error)=>{
    console.log(error);
})
async function fetchInfo(){
    try {
        const api = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        const res = await api.json();
        console.log(res);
    } catch (error) {
        console.log(error);
    }
}
fetchInfo();

function double(a){
    return function(b){
        return a*b;
    }
}
const double2 = double(3);
console.log(double2(9));

const numbers = [1,2,3,4];
const result = numbers.reduce((acc,curr)=>{
    return acc + curr;
},0);
console.log('The result :', result);
function* infiniteSequence(){
    let num=1;
    while(true){
        yield(num);
        num++;
    }
}
const seq = infiniteSequence();
console.log(seq.next().value);
function reverseStr(str){
    let reversed = '';
    for(let i=str.length-1;i>=0;i--){
        reversed += str[i];
    }
    return reversed;
}
console.log("The reverse string: ", reverseStr("tina"));
function findLargestWord(sentence){
    let words = sentence.split(' ');
    let longestWord = '';
    for(let word of words){
        if(word.length > longestWord.length){
            longestWord = word;
        }
    }
    return longestWord;
}
console.log("The longest word from a sentence :", findLargestWord("I LOVE CODING"));
function palindrome(str){
    let reverseStr =  str.split('').reverse().join('');
    console.log(reverseStr);
    return str === reverseStr;
}
console.log('The palindrome :', palindrome("mam"));
function removeDuplicates(arr){
    let uniqueElements = [];
    for(let i=0;i<arr.length;i++){
        if(uniqueElements.indexOf(arr[i]) === -1){
            uniqueElements.push(arr[i]);
        }
    }
    return uniqueElements;
}
console.log("The unique elements :", removeDuplicates([1,2,3,4,4,90,90]));
function countVowels(str){
    let vowels = ["a","e","i","o","u"];
    let count = 0;
    for(let c of str){
        if(vowels.includes(c)){
            count++;
        }
    }
    return count;
}
console.log("The vowels count :", countVowels("tina"));
function largestNumber(arr){
    let maxi = 0;
    for(let i=0;i<arr.length;i++){
        if(arr[i] > arr[maxi]){
            maxi = i;
        }
    }
    return arr[maxi];
}
console.log("The largest number :", largestNumber([100,2,3,49]))
function isPrime(num){
    for(let i=2;i<num/2;i++){
        if(num%i===1){
            return "prime";
        }
    }
}
console.log('The prime:', isPrime(5));
function factorial(num){
    if(num ==0){
        return 1;
    }
    let fact=1;
    for(let i=1;i<num;i++){
        fact *= i;
    }
    return fact;
}
console.log("The factorial:", factorial(5));
function removeWhiteSpace(str){
    return str.replaceAll(/\s/g,'');
}
console.log("the remove white space:", removeWhiteSpace("tina             banik"));

const EventEmitter = require('events');
const myEventEmitter =new  EventEmitter();
myEventEmitter.on('greet',(name)=>{
    console.log(`The name: ${name}`);
});
myEventEmitter.emit('greet',"Tina");

const fs =require('fs');
fs.readFile("example.txt","utf8",(err,data)=>{
    if(err){
        return err;
    }
    console.log(data);
});
function readFilePromise(filePath,encoding){
    return new Promise((resolve, reject) => {
        fs.readFile(filePath,encoding,(err,data)=>{
            if(err){
                reject(err);
            }else{
                resolve(data);
            }
        })
    })
}
readFilePromise("example.txt","example_1.txt","utf8")
.then((data)=>{console.log("The data in promise:", data)})
.catch((err)=>{console.log("The error during the file:", err)});
const fs =require('fs').promises;
async function readfile(){
    try {
        const data = await fs.readFile("example.txt","utf8");
        console.log("the data :", data);
    } catch (error) {
        return error;
    }
}
readfile()
const fs = require('fs').promises;

async function concatenateFiles(file1, file2, outputFile) {
    try {
        // Read both files in parallel using Promise.all
        const [content1, content2] = await Promise.all([
            fs.readFile(file1, 'utf8'),
            fs.readFile(file2, 'utf8')
        ]);
        // Combine the contents with a newline between them
        const combinedContent = `${content1}\n${content2}`;
        // Write to the output file
        await fs.writeFile(outputFile, combinedContent);
        console.log(`Successfully combined ${file1} and ${file2} into ${outputFile}`);
        console.log('Combined content:');
        console.log(combinedContent);
    } catch (err) {
        console.error('Error:', err);
    }
}

// Usage:
concatenateFiles('example.txt', 'example_1.txt', 'combined.txt');
const result = null || undefined && "JS" || "Javascript";
console.log(result);

let name = null; let greeting = `Hello, ${name ?? "Guest"}!`; console.log("The greetings : ",greeting);