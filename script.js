const wordInput = document.getElementById('wordInput');
const searchBtn = document.getElementById('searchBtn');
const resultArea = document.getElementById('resultArea');
const errorMessage = document.getElementById('errorMessage');

const wordTitle = document.getElementById('wordTitle');
const phonetic = document.getElementById('phonetic');
const partOfSpeech = document.getElementById('partOfSpeech');
const meaning = document.getElementById('meaning');
const example = document.getElementById('example');
const audioBtn = document.getElementById('audioBtn');

let audio;

// Search triggers also on pressing Enter key [cite: 80]
wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWordData();
});

searchBtn.addEventListener('click', fetchWordData);

async function fetchWordData() {
    const word = wordInput.value.trim();

    // Empty input error handling 
    if (!word) {
        alert("Please enter a word to search.");
        return;
    }

    try {
        // API Details [cite: 95, 96]
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        
        if (!response.ok) throw new Error();

        const data = await response.json();
        displayData(data[0]);
    } catch (err) {
        // Word not found handling 
        resultArea.classList.add('hidden');
        errorMessage.innerText = "Word not found. Please try another word.";
        errorMessage.classList.remove('hidden');
    }
}

function displayData(data) {
    errorMessage.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // Basic Info
    wordTitle.innerText = data.word;
    phonetic.innerText = data.phonetic || data.phonetics[0]?.text || "N/A";

    // Meaning & Part of Speech [cite: 82, 83]
    const definitionObj = data.meanings[0];
    partOfSpeech.innerText = definitionObj.partOfSpeech;
    meaning.innerText = definitionObj.definitions[0].definition;

    // Example Sentence Logic 
    const exampleText = definitionObj.definitions[0].example;
    example.innerText = exampleText ? `"${exampleText}"` : "Example not available";

    // Audio Logic 
    const audioSource = data.phonetics.find(p => p.audio !== "")?.audio;
    if (audioSource) {
        audio = new Audio(audioSource);
        audioBtn.classList.remove('hidden');
    } else {
        audioBtn.classList.add('hidden');
    }
}

// Play Audio 
audioBtn.addEventListener('click', () => {
    if (audio) audio.play();
});