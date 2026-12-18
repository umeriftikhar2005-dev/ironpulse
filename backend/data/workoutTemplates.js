/* Predefined workout programmes. Each session lists [exerciseId, sets, reps, restSeconds]. */
  const workouts = [
    {
      id: 'beginner-full-body', name: 'Beginner Full Body', level: 'Beginner', days: 3, duration: 45,
      goals: ['general', 'weight-loss', 'strength', 'maintenance'], requires: ['gym', 'dumbbell'], color: '#1D4E89',
      muscles: ['Full body', 'Legs', 'Chest', 'Back', 'Core'],
      equipment: 'Dumbbells, bench, cable or pulldown machine',
      description: 'Three short full-body sessions a week that teach the core movement patterns — squat, push, pull and hinge — with plenty of rest. Ideal for your first 8–12 weeks.',
      sessions: [
        { name: 'Session A', items: [['goblet-squat', 3, '10', 90], ['push-up', 3, '8–12', 60], ['db-row', 3, '10 each', 75], ['glute-bridge', 3, '12', 45], ['plank', 3, '30 s', 45]] },
        { name: 'Session B', items: [['leg-press', 3, '10–12', 90], ['incline-db-press', 3, '10', 90], ['lat-pulldown', 3, '10–12', 90], ['walking-lunge', 2, '8 each', 75], ['dead-bug', 3, '8 each', 45]] },
      ],
    },
    {
      id: 'muscle-building', name: 'Muscle Building Program', level: 'Intermediate', days: 4, duration: 60,
      goals: ['muscle-gain', 'strength'], requires: ['gym'], color: '#D7263D',
      muscles: ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms'],
      equipment: 'Full gym',
      description: 'A four-day body-part programme focused on moderate reps and steady progressive overload. Add a small amount of weight or one rep each week when all sets feel solid.',
      sessions: [
        { name: 'Chest & Triceps', items: [['bench-press', 4, '6–10', 120], ['incline-db-press', 3, '8–12', 90], ['cable-fly', 3, '12–15', 60], ['triceps-pushdown', 3, '12–15', 60], ['bench-dip', 2, '10–12', 60]] },
        { name: 'Back & Biceps', items: [['lat-pulldown', 4, '8–12', 90], ['cable-row', 3, '10–12', 90], ['db-row', 3, '10 each', 75], ['db-curl', 3, '10–12', 60], ['hammer-curl', 3, '10–12', 60]] },
        { name: 'Legs', items: [['back-squat', 4, '6–8', 150], ['rdl', 3, '8–10', 90], ['leg-press', 3, '10–12', 90], ['walking-lunge', 2, '10 each', 75], ['calf-raise', 4, '15', 45]] },
        { name: 'Shoulders & Core', items: [['ohp', 4, '6–10', 120], ['lateral-raise', 3, '12–15', 60], ['face-pull', 3, '12–15', 60], ['hanging-knee-raise', 3, '10–12', 60], ['plank', 3, '45 s', 45]] },
      ],
    },
    {
      id: 'weight-loss-conditioning', name: 'Weight Loss & Conditioning', level: 'Beginner', days: 4, duration: 40,
      goals: ['weight-loss', 'endurance', 'general'], requires: ['dumbbell', 'gym', 'bodyweight'], color: '#E07A1F',
      muscles: ['Full body', 'Cardiovascular', 'Core'],
      equipment: 'Bodyweight, optional dumbbells',
      description: 'Circuit-style sessions that combine strength moves with cardio intervals to keep your heart rate up. Work at a pace that feels challenging but sustainable.',
      sessions: [
        { name: 'Circuit 1', items: [['high-knees', 4, '30 s', 30], ['goblet-squat', 3, '12', 45], ['push-up', 3, '10', 45], ['mountain-climber', 3, '30 s', 30], ['glute-bridge', 3, '15', 30]] },
        { name: 'Cardio & Core', items: [['incline-walk', 1, '25 min', 0], ['dead-bug', 3, '10 each', 30], ['russian-twist', 3, '12 each', 30], ['plank', 3, '30 s', 30]] },
        { name: 'Circuit 2', items: [['walking-lunge', 3, '10 each', 45], ['db-row', 3, '12 each', 45], ['burpee', 3, '8', 60], ['calf-raise', 3, '15', 30], ['bird-dog', 3, '8 each', 30]] },
      ],
    },
    {
      id: 'upper-lower', name: 'Upper / Lower Split', level: 'Intermediate', days: 4, duration: 60,
      goals: ['strength', 'muscle-gain'], requires: ['gym'], color: '#2B8C9C',
      muscles: ['Upper body', 'Lower body'],
      equipment: 'Full gym',
      description: 'Train upper and lower body twice a week each. Heavier compound lifts come first while you are fresh, followed by accessory work for balance.',
      sessions: [
        { name: 'Upper A', items: [['bench-press', 4, '5–8', 150], ['cable-row', 4, '8–10', 90], ['ohp', 3, '8–10', 90], ['lat-pulldown', 3, '10–12', 75], ['db-curl', 2, '12', 60], ['triceps-pushdown', 2, '12', 60]] },
        { name: 'Lower A', items: [['back-squat', 4, '5–8', 150], ['rdl', 3, '8–10', 120], ['bulgarian-split-squat', 3, '8 each', 90], ['calf-raise', 3, '15', 45], ['plank', 3, '45 s', 45]] },
        { name: 'Upper B', items: [['incline-db-press', 4, '8–10', 90], ['pull-up', 4, '6–10', 120], ['lateral-raise', 3, '12–15', 60], ['face-pull', 3, '15', 60], ['hammer-curl', 2, '12', 60]] },
        { name: 'Lower B', items: [['deadlift', 3, '3–5', 180], ['leg-press', 3, '10–12', 90], ['walking-lunge', 3, '10 each', 75], ['hanging-knee-raise', 3, '10', 60]] },
      ],
    },
    {
      id: 'push-pull-legs', name: 'Push Pull Legs', level: 'Advanced', days: 6, duration: 70,
      goals: ['muscle-gain', 'strength'], requires: ['gym'], color: '#6D4BD8',
      muscles: ['Push muscles', 'Pull muscles', 'Legs'],
      equipment: 'Full gym',
      description: 'A high-frequency split for experienced lifters: push, pull and legs, run twice per week (or once for a 3-day version). Recovery, sleep and nutrition matter a lot at this volume.',
      sessions: [
        { name: 'Push', items: [['bench-press', 4, '5–8', 150], ['ohp', 3, '8–10', 120], ['incline-db-press', 3, '8–12', 90], ['lateral-raise', 4, '12–15', 60], ['triceps-pushdown', 3, '12–15', 60]] },
        { name: 'Pull', items: [['deadlift', 3, '3–5', 180], ['pull-up', 4, '6–10', 120], ['cable-row', 3, '10–12', 90], ['face-pull', 3, '15', 60], ['db-curl', 3, '10–12', 60], ['hammer-curl', 2, '12', 60]] },
        { name: 'Legs', items: [['back-squat', 4, '5–8', 150], ['rdl', 3, '8–10', 120], ['leg-press', 3, '10–12', 90], ['bulgarian-split-squat', 3, '8 each', 90], ['calf-raise', 4, '15–20', 45], ['hanging-knee-raise', 3, '12', 60]] },
      ],
    },
    {
      id: 'home-workout', name: 'Home Workout Program', level: 'Beginner', days: 3, duration: 35,
      goals: ['general', 'weight-loss', 'maintenance', 'endurance'], requires: ['bodyweight', 'band', 'home'], color: '#1F8A4C',
      muscles: ['Full body', 'Core', 'Cardiovascular'],
      equipment: 'Bodyweight, optional resistance band',
      description: 'No gym needed. Bodyweight and band exercises you can do in a living room, with simple options to make each move easier or harder.',
      sessions: [
        { name: 'Home Strength', items: [['walking-lunge', 3, '10 each', 60], ['push-up', 3, '8–12', 60], ['band-pull-apart', 3, '15', 45], ['glute-bridge', 3, '15', 45], ['plank', 3, '30 s', 45]] },
        { name: 'Home Cardio', items: [['high-knees', 4, '30 s', 30], ['mountain-climber', 4, '30 s', 30], ['russian-twist', 3, '12 each', 30], ['calf-raise', 3, '20', 30], ['bird-dog', 3, '8 each', 30]] },
        { name: 'Bands & Core', items: [['band-chest-press', 3, '12–15', 45], ['band-curl', 3, '12–15', 45], ['face-pull', 3, '15', 45], ['pike-push-up', 3, '6–10', 60], ['dead-bug', 3, '8 each', 45]] },
      ],
    },
  ];
  const workoutById = (id) => workouts.find((w) => w.id === id);

module.exports = { workouts, workoutById };
