// Fills the shared collections (exercise library and articles) the first time they are needed.
// This means a fresh MongoDB database works straight away, locally and on Vercel.
const Exercise = require('../models/Exercise');
const Article = require('../models/Article');
const { exercises } = require('../data/exercises');
const { articles } = require('../data/articles');

async function seedExercisesIfEmpty() {
  const count = await Exercise.countDocuments();
  if (count > 0) return;
  const docs = exercises.map((e) => ({
    slug: e.id,
    name: e.name,
    muscleGroup: e.category,
    muscles: e.muscles,
    primary: e.primary,
    equipment: e.equipment,
    equipmentTags: e.equip,
    level: e.level,
    sets: e.sets,
    reps: e.reps,
    rest: e.rest,
    steps: e.steps,
    tip: e.tip,
  }));
  await Exercise.insertMany(docs, { ordered: false }).catch(() => {}); // ignore duplicates if two requests seed at once
}

// The built-in articles are stored as blocks; convert them to our simple text format.
function blocksToText(blocks) {
  return blocks
    .map((b) => {
      if (b.h) return '## ' + b.h;
      if (b.ul) return b.ul.map((item) => '- ' + item).join('\n');
      return b.p;
    })
    .join('\n\n');
}

async function seedArticlesIfEmpty() {
  const count = await Article.countDocuments();
  if (count > 0) return;
  const docs = articles.map((a) => ({
    title: a.title,
    category: a.category,
    summary: a.description,
    content: blocksToText(a.body),
    readMins: a.readMins,
    publishedAt: new Date(a.date),
  }));
  await Article.insertMany(docs);
}

module.exports = { seedExercisesIfEmpty, seedArticlesIfEmpty };
