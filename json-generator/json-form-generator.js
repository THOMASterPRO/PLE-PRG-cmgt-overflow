const fs = require('fs');
const path = require('path');

/**
 * Hotness Engine Dataset Generator v5
 * Execute with NodeJS
 * Genereert 100 records en schrijft deze weg naar dataset.json
 */

/**
 * 
 * @param {object[]} arr 
 */
const shuffleArray = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
};

const generateData = () => {
    const data = [];
    const now = Math.floor(Date.now() / 1000);
    const HOUR = 3600, DAY = 86400, MONTH = 2592000, YEAR = 31536000;

    // --- TITEL MATRIX ---
    const hooks = ["De waarheid over", "Stop met", "Waarom ik hou van", "Eindelijk uitgelegd:", "De toekomst van", "Hoe master je", "Mijn grootste fout met", "10 tips voor", "Is dit het einde van"];
    const topics = ["React Server Components", "Legacy PHP code", "Docker op Windows", "AI-driven development", "Centraal CSS beheer", "Rust voor web devs", "SQL Joins", "TypeScript Generic types", "Microservices", "Full-stack mentaliteit"];
    const tags = ["(Must read)", "in 2026", "voor beginners", "voor experts", "🔥", "🚀", "(!)"];

    const generateTitle = () => {
        const h = hooks[Math.floor(Math.random() * hooks.length)];
        const t = topics[Math.floor(Math.random() * topics.length)];
        const tg = Math.random() > 0.6 ? tags[Math.floor(Math.random() * tags.length)] : "";
        return `${h} ${t} ${tg}`.trim();
    };

    // --- CONTENT MATRIX ---
    const subjects = ["Junior developers", "Senior architects", "Product Owners", "De nieuwe API", "De database", "De front-end stack"];
    const actions = ["zorgt voor enorme vertraging", "is eigenlijk geniaal", "moet morgen herschreven worden", "verbaast de hele community", "is de reden dat we dit doen", "werkt alleen op mijn machine"];
    const closers = ["Wat is jouw mening?", "Deel dit met je team.", "Ik hoor het graag in de comments.", "Dit bespaart je uren.", "Echt waar.", "#codinglife"];

    const generateSentence = () => {
        return `${subjects[Math.floor(Math.random() * subjects.length)]} ${actions[Math.floor(Math.random() * actions.length)]}. ${closers[Math.floor(Math.random() * closers.length)]}`;
    };

    /**
     * @param {'short' | 'medium' | 'long'} lengthType
     */
    const generateContent = (lengthType) => {
        let count = lengthType === 'short' ? 1 : (lengthType === 'medium' ? 4 : 12);
        let sentences = [];
        for (let i = 0; i < count; i++) sentences.push(generateSentence());
        return sentences.join(" ");
    };

    // --- LOOP VOOR 100 RECORDS ---
    for (let i = 1; i <= 100; i++) {
        let item = {
            id: i,
            title: generateTitle(),
            content: "",
            upvotes: 0,
            downvotes: 0,
            reactions: 0,
            ranking_author: 0,
            created_at: 0,
            updated_at: 0
        };

        const roll = Math.random();
        item.content = roll < 0.3 ? generateContent('short') : (roll < 0.7 ? generateContent('medium') : generateContent('long'));

        if (i == 1) { // Zeer recente post zonder votes
            item.created_at = now - (HOUR * (Math.random() * 2)); // 0-2 uur oud
            item.upvotes = 0;
            item.downvotes = 0;
            item.reactions = 0;
            item.ranking_author = Math.floor(Math.random() * 25) + 1;
        }
        else if (i == 2) { // Recente post met minimale interactie
            item.created_at = now - (HOUR * (Math.random() * 5)); // 0-5 uur oud
            item.upvotes = Math.floor(Math.random() * 5);
            item.downvotes = Math.floor(Math.random() * 2);
            item.reactions = Math.floor(Math.random() * 2);
            item.ranking_author = Math.floor(Math.random() * 2500) + 1000;
        }
        else if (i <= 5) { // Golden oldy
            item.created_at = now - (YEAR + (Math.random() * YEAR));
            item.upvotes = Math.floor(Math.random() * 5000) + 2000;
            item.downvotes = Math.floor(Math.random() * 150);
            item.reactions = Math.floor(Math.random() * 500);
            item.ranking_author = Math.floor(Math.random() * 2500) + 1000;
        }

        else if (i <= 15) { // Controversieel
            item.created_at = now - (DAY * (Math.random() * 10));
            item.upvotes = Math.floor(Math.random() * 1200) + 800;
            item.downvotes = Math.floor(Math.random() * 1100) + 700;
            item.reactions = Math.floor(Math.random() * 800) + 300;
            item.ranking_author = Math.floor(Math.random() * 200);
        }
        else if (i <= 25) { // Slow Burner (Oud maar herontdekt)
            item.created_at = now - (MONTH * 8);
            item.updated_at = now - (HOUR * (Math.random() * 4)); // Recent geüpdatet
            item.upvotes = Math.floor(Math.random() * 2000) + 1000;
            item.reactions = Math.floor(Math.random() * 80);
            item.ranking_author = Math.floor(Math.random() * 600);
        }
        else { // Nieuwe Fluff (Veel lage prioriteit entries)
            item.created_at = now - (Math.random() * (HOUR * 24));
            item.upvotes = Math.floor(Math.random() * 30);
            item.downvotes = Math.floor(Math.random() * 15);
            item.reactions = Math.floor(Math.random() * 8);
            item.ranking_author = Math.floor(Math.random() * 100);
        }

        if (item.updated_at === 0) item.updated_at = item.created_at;
        data.push(item);
    }

    shuffleArray(data);
    data.forEach((item, index) => {
        item.id = index + 1;
    });

    // Schrijf naar data-folder, overschrijf eerdere dataset
    const filePath = path.join(__dirname, '..', 'data', 'dataset.json');
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');

    console.log(`✅ Random dataset opgeslagen in: ${filePath}`);
};

generateData();