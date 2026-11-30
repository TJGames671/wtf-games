const dialects = {
    normal: [
        "meow",
        "mrrp",
        "mraow",
        "nya",
        "prrr",
        "mew"
    ],

    british: [
        "meow, mate",
        "quite meow",
        "splendid mrrp",
        "cheerio meow",
        "good heavens",
        "mrow indeed"
    ],

    medieval: [
        "m'rrrp",
        "thy meow",
        "hark",
        "forsooth",
        "mraoweth",
        "ye olde meow"
    ],

    quantum: [
        "meow",
        "not meow",
        "both meow and not meow",
        "schrödinger",
        "uncertain mrrp",
        "quantum nya"
    ],

    angry: [
        "HISS",
        "MEOW!",
        "MRRRROW!",
        "GRRR",
        "ANGRY MEOW",
        "hiss hiss"
    ],

    orange: [
        "meow",
        "food",
        "lasagna",
        "where braincell",
        "chair",
        "meow"
    ]
};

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

function generateMeow(wordCount, dialect) {

    const words = dialects[dialect];
    let result = [];

    for (let i = 0; i < wordCount; i++) {
        result.push(
            words[Math.floor(Math.random() * words.length)]
        );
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

    const dialect =
        document.getElementById("dialect").value;

    if (!input) {
        document.getElementById("output").textContent =
            "The cat refuses to translate.";
        return;
    }

    const wordCount =
        input.split(/\s+/).length;

    document.getElementById("output").textContent =
        generateMeow(wordCount, dialect);

    document.getElementById("confidence").textContent =
        (95 + Math.random() * 5).toFixed(2) + "%";

    document.getElementById("mood").textContent =
        randomChoice(catMoods);
});

const wordCount = input.split(/\s+/).length;

  document.getElementById("output").textContent =
    generateMeow(wordCount);

  document.getElementById("confidence").textContent =
    (95 + Math.random() * 5).toFixed(2) + "%";

  document.getElementById("mood").textContent =
    randomChoice(catMoods);
});
