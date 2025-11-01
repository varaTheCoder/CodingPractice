// 21.	Given an array of strings, reverse each word in the sentence?

const sentences = ["Hello World", "JavaScript is fun", "OpenAI GPT"];

const reverse_sentences = sentences.map((word) => {
   return word.split(' ').reverse().join(' ');
})


console.log(reverse_sentences)
