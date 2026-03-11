// Dom
document.addEventListener("DOMContentLoaded", function () {

    const sentenceInput = document.getElementById("sentence");
    const sentenceCount = document.getElementById("sent-count")
    const ButtonPress = document.getElementById("Execute");
    const wordsDiv = document.getElementById("words");


    function SentenceCount() {
        let sentence = sentenceInput.value;

        let cleaned = sentence.replace(/[^a-zA-Z0-9 ]/g, ""); //removes everything that isnt a letter
        
        let words = cleaned.trim().split(" "); //puts a space between each word, removes extra spaces as well
        words = words.filter(word => word.length > 0); //removes empty strings
        sentenceCount.value = words.length;

        wordsDiv.innerHTML = "";

        words.forEach(word => {
            let span = document.createElement("span");
            span.style.textDecoration = "underline";
            span.textContent = word + " ";
            wordsDiv.appendChild(span);
        });
    }
    ButtonPress.addEventListener("click", SentenceCount);
});