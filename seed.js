const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/web-ascent")
    .then(() => console.log("MongoDB connected for seeding"))
    .catch(err => console.log(err));

const MissionSchema = new mongoose.Schema({
    id: String,
    title: String,
    tier: String,
    rewardPoints: Number,
    content: String,
    task: String
});

const Mission = mongoose.model("Mission", MissionSchema);

const missions = [
    {
        id: "HTML1",
        title: "HTML: Основные теги",
        tier: "HTML",
        rewardPoints: 50,
        content: "Вы изучите <html>, <head>, <body> и зачем они нужны.",
        task: "Что делает тег <body>?"
    },
    {
        id: "HTML2",
        title: "HTML: Заголовки и параграфы",
        tier: "HTML",
        rewardPoints: 50,
        content: "Теги <h1>-<h6> используются для заголовков.",
        task: "Какой тег делает самый крупный заголовок?"
    },
    {
        id: "CSS1",
        title: "CSS: Основы",
        tier: "CSS",
        rewardPoints: 70,
        content: "CSS оформляет страницы. property: value;",
        task: "Какое свойство меняет цвет текста?"
    },
    {
        id: "CSS2",
        title: "CSS: Flexbox",
        tier: "CSS",
        rewardPoints: 80,
        content: "Flexbox помогает размещать элементы.",
        task: "Как включить flex-контейнер?"
    }
];

async function seed() {
    await Mission.deleteMany();
    await Mission.insertMany(missions);
    console.log("missions added");
    process.exit();
}

seed();
