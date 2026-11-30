const meowWords = [
    "meow",
    "mrow",
    "mrrp",
    "nya",
    "mrrrr",
    "mew",
    "prrr",
    "mrrow",
    "hiss",
    "mraow"
];

const catMoods = [
    "Judgmental",
    "Hungry",
    "Sleepy",
    "Chaotic",
    "Plotting",
    "Evil",
    "Confused",
    "Demanding Treats",
    "Zoomies",
    "Tax Evasion"
];

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateMeow(wordCount) {
    let result = [];

    for (let i = 0; i < wordCount; i++) {
        result.push(randomChoice(meowWords));
    }

    return result.join(" ");
}

document
    .getElementById("translateBtn")
    .addEventListener("click", () => {

        const input = document
            .getElementById("input")
            .value
            .trim();

        if (!input) {
            document.getElementById("output").textContent =
                "angry meow";
            return;
        }

        const wordCount = input.split(/\s+/).length;

        document.getElementById("output").textContent =
            generateMeow(wordCount);

        document.getElementById("confidence").textContent =
            (95 + Math.random() * 5).toFixed(2) + "%";

        document.getElementById("mood").textContent =
            randomChoice(catMoods);
    });
