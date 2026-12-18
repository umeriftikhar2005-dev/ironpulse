/* Healthcare specialist guidance — general signposting only, never a diagnosis. */
  export const specialists = [
    { id: 'ortho', name: 'Orthopedic Specialist', icon: 'shield', color: '#1D4E89', focus: 'Bone, joint and musculoskeletal injuries',
      helps: ['Suspected fractures or dislocations', 'Ligament or tendon tears', 'Persistent joint pain that limits movement', 'Injuries that may need imaging or surgery'] },
    { id: 'physio', name: 'Physiotherapist', icon: 'activity', color: '#1F8A4C', focus: 'Rehabilitation, mobility and movement-related problems',
      helps: ['Recovering strength and range of motion after injury', 'Posture and movement problems', 'Exercise-based rehabilitation plans', 'Returning safely to training'] },
    { id: 'sports', name: 'Sports Medicine Physician', icon: 'dumbbell', color: '#D7263D', focus: 'Sports-related injuries and exercise-related conditions',
      helps: ['Overuse injuries such as shin splints or tendinopathy', 'Assessing readiness to return to sport', 'Exercise-induced breathing or heat issues', 'Concussion in sport'] },
    { id: 'cardio', name: 'Cardiologist', icon: 'heart', color: '#B42318', focus: 'Heart-related concerns',
      helps: ['Chest discomfort or palpitations during exercise', 'Unusual breathlessness', 'Known heart conditions before starting training', 'High blood pressure management'] },
    { id: 'derm', name: 'Dermatologist', icon: 'user', color: '#B23A82', focus: 'Skin conditions',
      helps: ['Persistent rashes or chafing', 'Fungal skin infections common in gyms', 'Acne or skin reactions', 'Changes in moles or skin spots'] },
    { id: 'diet', name: 'Nutritionist / Dietitian', icon: 'apple', color: '#E07A1F', focus: 'Nutrition-related guidance',
      helps: ['Personalised eating plans', 'Food allergies and intolerances', 'Nutrition for medical conditions such as diabetes', 'Healthy weight change strategies'] },
  ];

  export const concerns = [
    { id: 'knee', name: 'Knee pain', area: 'Lower body', specialists: ['physio', 'ortho', 'sports'],
      about: 'Knee pain during squats, lunges or running is common and often relates to load, technique or overuse. It can also follow a twist or impact.',
      start: 'A physiotherapist is a good first point of contact for gradual-onset pain. See an orthopedic specialist after a twisting injury, locking, or if the knee gives way.',
      redFlags: ['Unable to bear weight', 'Rapid swelling after an injury', 'The knee locks or gives way', 'Visible deformity'] },
    { id: 'shoulder', name: 'Shoulder injury', area: 'Upper body', specialists: ['physio', 'ortho', 'sports'],
      about: 'Shoulder problems often appear with pressing or overhead movements and may involve the rotator cuff or surrounding tissues.',
      start: 'A physiotherapist can assess movement and strength. An orthopedic specialist is appropriate for suspected dislocation, significant weakness or pain after a fall.',
      redFlags: ['Shoulder looks out of place', 'Sudden inability to lift the arm', 'Numbness or tingling down the arm', 'Pain after a fall or heavy impact'] },
    { id: 'back', name: 'Back pain', area: 'Spine', specialists: ['physio', 'sports', 'ortho'],
      about: 'Most lower-back pain related to exercise improves with time, gentle movement and gradual return to loading.',
      start: 'A physiotherapist or sports medicine physician can guide recovery. Seek urgent care for any of the warning signs below.',
      redFlags: ['Numbness in the groin or inner thighs', 'New problems controlling bladder or bowel', 'Weakness in the legs', 'Back pain with fever or after significant trauma'] },
    { id: 'strain', name: 'Muscle strain', area: 'Any muscle', specialists: ['physio', 'sports'],
      about: 'A strain is an overstretch or tear of muscle fibres, often felt as sudden pain during a sprint or heavy lift.',
      start: 'Mild strains often settle with relative rest and gradual reloading. A physiotherapist can guide rehabilitation; see a sports medicine physician for severe or recurring strains.',
      redFlags: ['A popping sound with immediate loss of function', 'Large bruising or a visible gap in the muscle', 'Severe pain that does not ease'] },
    { id: 'joint', name: 'Joint pain', area: 'Any joint', specialists: ['ortho', 'physio', 'sports'],
      about: 'Ongoing aches in several joints can have many causes, from training load to medical conditions that need assessment.',
      start: 'See an orthopedic specialist or your doctor for persistent or multiple-joint pain; a physiotherapist can help with training-related aches.',
      redFlags: ['Hot, red or very swollen joint', 'Joint pain with fever', 'Pain that wakes you at night every night', 'Pain in several joints with stiffness every morning'] },
    { id: 'ankle', name: 'Ankle injury', area: 'Lower body', specialists: ['physio', 'ortho', 'sports'],
      about: 'Ankle sprains are common in running, jumping and sports with quick direction changes.',
      start: 'Most sprains are managed with a physiotherapist’s guidance. See an orthopedic specialist if you cannot walk, or if there is pain directly on the bone.',
      redFlags: ['Unable to take four steps', 'Tenderness directly on the ankle bones', 'Foot is cold, pale or numb', 'Visible deformity'] },
    { id: 'mobility', name: 'Exercise-related mobility problems', area: 'Movement', specialists: ['physio', 'sports'],
      about: 'Stiffness or limited range of motion can make some exercises uncomfortable or hard to perform with good form.',
      start: 'A physiotherapist can assess your movement and suggest mobility work. Sports medicine physicians help when stiffness relates to a sports injury.',
      redFlags: ['Sudden loss of movement', 'Stiffness with swelling and fever', 'Progressive weakness'] },
    { id: 'chest', name: 'Chest discomfort or palpitations during exercise', area: 'Heart', specialists: ['cardio'],
      about: 'Chest discomfort, unusual breathlessness, fainting or a racing irregular heartbeat during exercise should always be taken seriously.',
      start: 'Stop exercising. If symptoms are severe or do not settle quickly, call emergency services. Otherwise arrange a prompt review with a doctor, who may refer you to a cardiologist.',
      redFlags: ['Chest pain or pressure', 'Fainting or near-fainting', 'Severe breathlessness', 'Pain spreading to arm, jaw or back'] },
    { id: 'skin', name: 'Skin rash or chafing', area: 'Skin', specialists: ['derm'],
      about: 'Sweat, friction and shared equipment can contribute to chafing and fungal infections.',
      start: 'See a dermatologist or your doctor for rashes that persist, spread or keep returning.',
      redFlags: ['Rapidly spreading redness', 'Rash with fever', 'Swelling of face or lips (possible allergic reaction)'] },
    { id: 'nutrition', name: 'Diet, allergies or weight concerns', area: 'Nutrition', specialists: ['diet'],
      about: 'Personalised nutrition matters especially with food allergies, medical conditions or large weight changes.',
      start: 'A registered dietitian or qualified nutritionist can create a plan that fits your health needs and culture.',
      redFlags: ['Unexplained weight loss', 'Signs of allergic reaction after eating', 'Feeling faint or dizzy regularly'] },
  ];

  export const emergencySigns = ['Chest pain, pressure or tightness', 'Fainting or collapse', 'Sudden severe shortness of breath', 'Sudden weakness, numbness or drooping on one side of the face or body', 'A suspected broken bone with deformity, or a head injury with confusion', 'Signs of heat stroke: confusion, hot dry skin, very high body temperature'];
  export const specialistById = (id) => specialists.find((s) => s.id === id);

/* Common possible causes for each concern in the directory (general information only). */
export const concernCauses = {
  knee: ['Sudden increase in squats, lunges or running', 'Technique issues such as knees caving inward', 'Overuse of the tendon below the kneecap', 'Twisting injuries to ligaments or cartilage'],
  shoulder: ['Too much overhead pressing too soon', 'Weak or tired rotator cuff muscles', 'Poor posture during pressing', 'Falls onto an outstretched arm'],
  back: ['Lifting with a rounded back or too much load', 'Sudden jump in training volume', 'Long periods of sitting', 'Muscle tightness or fatigue'],
  strain: ['Skipping a warm-up', 'Explosive movements when tired', 'Lifting more than you are used to', 'Previous strain in the same muscle'],
  joint: ['Repetitive loading without enough recovery', 'Previous injuries', 'Inflammatory or age-related joint conditions', 'Poor movement mechanics'],
  ankle: ['Rolling the ankle on uneven ground', 'Landing awkwardly from jumps', 'Unsupportive footwear', 'Weak ankle stabilising muscles'],
  mobility: ['Long periods of inactivity', 'Tight hips, ankles or upper back', 'Old injuries that limit movement', 'Training through a restricted range'],
  chest: ['Heart rhythm problems', 'Underlying heart or blood-vessel conditions', 'Stimulants such as high caffeine or pre-workouts', 'Asthma or breathing problems (also need assessment)'],
  skin: ['Friction from clothing or skin rubbing', 'Sweat and damp clothing left on too long', 'Fungal infections picked up in gyms or showers', 'Reactions to detergents or equipment materials'],
  nutrition: ['Eating too little to support training', 'Unidentified food allergies or intolerances', 'Large, rapid weight changes', 'Restrictive or unbalanced diets'],
};

/* Emergency numbers by country, shown in the warning section. */
export const emergencyNumbers = {
  Pakistan: [['Rescue / Ambulance', '1122'], ['Edhi Ambulance', '115'], ['Police', '15']],
  'United States': [['Emergency (all services)', '911']],
  'United Kingdom': [['Emergency', '999'], ['NHS non-emergency advice', '111']],
  India: [['Emergency (all services)', '112'], ['Ambulance', '108']],
  Canada: [['Emergency (all services)', '911']],
  Australia: [['Emergency (all services)', '000']],
  'United Arab Emirates': [['Ambulance', '998'], ['Police', '999']],
  'Saudi Arabia': [['Ambulance', '997'], ['Unified emergency', '911']],
  'European Union': [['Emergency (all services)', '112']],
};