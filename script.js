const searchBtn = document.getElementById("searchBtn");
const wordInput = document.getElementById("wordInput");
const result = document.getElementById("result");

async function searchWord() {
    const word = wordInput.value.trim();

    if (!word) {
        result.innerHTML = "<p class='error'>Please enter a word.</p>";
        return;
    }

    try {
        result.innerHTML = "<p>Searching...</p>";

        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();

        const meaning = data[0].meanings[0];
        const definition = meaning.definitions[0];

        result.innerHTML = `
            <div class="word">${data[0].word}</div>
            <div class="phonetic">
                ${data[0].phonetic || "No phonetic available"}
            </div>

            <div class="partOfSpeech">
                ${meaning.partOfSpeech}
            </div>

            <div class="definition">
                <strong>Definition:</strong>
                ${definition.definition}
            </div>

            ${
                definition.example
                ? `<div class="example">
                    <strong>Example:</strong>
                    ${definition.example}
                   </div>`
                : ""
            }
        `;

    } catch (error) {
        result.innerHTML =
            "<p class='error'>Word not found. Try another word.</p>";
    }
}

searchBtn.addEventListener("click", searchWord);

wordInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchWord();
    }
});