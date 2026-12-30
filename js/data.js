// Munawwir — Structured daily exercise & body-shape programs
// All 5 user-selected goals with exact daily volume (sets, reps/time, rest, form cues)

window.MUNAWWIR_DATA = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  dayNames: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],

  dailyGuide: [
    {
      category: 'Lean Athletic & Calisthenics',
      target: '35–50 min / day',
      weeklyDays: '5 active + 2 mobility',
      dailyVolume: '12–16 total sets · 30–45s core holds',
      steps: '8,000–10,000',
      water: '2.5–3.0 L',
      focus: 'Bodyweight strength, relative control, sculpted V-taper'
    },
    {
      category: 'Weight Loss & Toning',
      target: '30–45 min / day',
      weeklyDays: '5–6 active days',
      dailyVolume: '3–4 circuit rounds · 40s work / 20s rest',
      steps: '10,000–12,000',
      water: '3.0 L',
      focus: 'Metabolic conditioning, full-body tone, calorie burn'
    },
    {
      category: 'Muscle & Strength',
      target: '45–60 min / day',
      weeklyDays: '4–5 lift days + 2 recovery',
      dailyVolume: '15–20 sets · 6–12 slow controlled reps',
      steps: '7,000–9,000',
      water: '3.0–3.5 L',
      focus: 'Progressive overload, density, balanced hypertrophy'
    },
    {
      category: 'Flexibility, Core & Posture',
      target: '20–30 min / day',
      weeklyDays: 'Daily (7 days)',
      dailyVolume: '6–8 holds · 45–60s per stretch or brace',
      steps: '7,000+',
      water: '2.5 L',
      focus: 'Joint range, spine alignment, rock-solid core'
    },
    {
      category: 'Beginner Daily Fitness',
      target: '15–25 min / day',
      weeklyDays: '5–6 gentle days',
      dailyVolume: '2–3 rounds · 8–12 easy reps · ample rest',
      steps: '6,000–8,000',
      water: '2.0–2.5 L',
      focus: 'Consistency first, habit building, zero burnout'
    }
  ],

  programs: [
    {
      id: 'calisthenics',
      name: 'Lean Athletic & Calisthenics',
      shortName: 'Calisthenics',
      badge: 'Bodyweight',
      tagline: 'Gymnastics-inspired strength, control & sculpted lines.',
      dailyTime: '35–45 min',
      daysPerWeek: '5–6 days',
      intensity: 'Moderate–High',
      dailyTargets: { steps: '9,000', water: '2.8 L', caloriesNote: 'Slight deficit or maintenance' },
      week: [
        {
          focus: 'Upper Push & Hollow Core',
          duration: 38,
          isRest: false,
          exercises: [
            { id: 'cal-mon-1', name: 'Scapular Push-Ups', sets: 3, reps: '12 reps', workSec: 35, restSec: 40, muscles: 'Shoulders · Serratus', cue: 'Arms locked straight; glide shoulder blades apart and together.' },
            { id: 'cal-mon-2', name: 'Tempo Push-Ups', sets: 4, reps: '10–12 reps', workSec: 45, restSec: 60, muscles: 'Chest · Triceps · Core', cue: 'Lower for 3 seconds, pause 1 second at bottom, drive cleanly up.' },
            { id: 'cal-mon-3', name: 'Pike Push-Ups', sets: 3, reps: '8–10 reps', workSec: 40, restSec: 60, muscles: 'Anterior Delts · Triceps', cue: 'Hips high in an inverted V; lower crown of head slightly forward of hands.' },
            { id: 'cal-mon-4', name: 'Chair or Bench Dips', sets: 3, reps: '10–12 reps', workSec: 40, restSec: 60, muscles: 'Triceps · Chest', cue: 'Keep chest proud and shoulders packed down away from ears.' },
            { id: 'cal-mon-5', name: 'Hollow Body Hold', sets: 3, reps: '35 sec hold', workSec: 35, restSec: 45, muscles: 'Deep Core · Abs', cue: 'Glue lower back firmly to the floor; legs extended and ribs tucked.' }
          ]
        },
        {
          focus: 'Legs, Balance & Explosiveness',
          duration: 40,
          isRest: false,
          exercises: [
            { id: 'cal-tue-1', name: 'Bodyweight Tempo Squats', sets: 4, reps: '15 reps', workSec: 45, restSec: 50, muscles: 'Quads · Glutes', cue: '3-second descent, heels planted, drive knees slightly outward.' },
            { id: 'cal-tue-2', name: 'Bulgarian Split Squats', sets: 3, reps: '10 / leg', workSec: 50, restSec: 60, muscles: 'Glutes · Quads · Balance', cue: 'Keep torso tall and lower back knee gently toward the floor.' },
            { id: 'cal-tue-3', name: 'Single-Leg Glute Bridge', sets: 3, reps: '12 / leg', workSec: 45, restSec: 45, muscles: 'Hamstrings · Glutes', cue: 'Squeeze glute for 2 seconds at the top; hips stay completely level.' },
            { id: 'cal-tue-4', name: 'Single-Leg Arabesque Hold', sets: 3, reps: '30s / leg', workSec: 30, restSec: 30, muscles: 'Balance · Posterior Chain', cue: 'Hinge at hips, extend back leg long, reach arms forward in one line.' },
            { id: 'cal-tue-5', name: 'Standing Calf Raises', sets: 3, reps: '20 reps', workSec: 40, restSec: 35, muscles: 'Calves', cue: 'Full stretch at bottom, pause briefly on big toes at peak.' }
          ]
        },
        {
          focus: 'Pull, Back & Grip',
          duration: 35,
          isRest: false,
          exercises: [
            { id: 'cal-wed-1', name: 'Active Dead Hang / Scapular Pulls', sets: 3, reps: '30 sec', workSec: 30, restSec: 45, muscles: 'Lats · Grip', cue: 'Draw shoulders down away from ears; no bar? Perform towel doorway pulls.' },
            { id: 'cal-wed-2', name: 'Inverted Rows (Table/Bar)', sets: 4, reps: '10 reps', workSec: 45, restSec: 60, muscles: 'Upper Back · Biceps', cue: 'Body rigid like a plank; pull chest squarely to edge.' },
            { id: 'cal-wed-3', name: 'Superman Pull-Downs', sets: 3, reps: '12 reps', workSec: 40, restSec: 40, muscles: 'Lower Back · Rear Delts', cue: 'Lift chest slightly, squeeze elbows back toward ribs with control.' },
            { id: 'cal-wed-4', name: 'Reverse Snow Angels', sets: 3, reps: '12 reps', workSec: 40, restSec: 40, muscles: 'Posture · Mid-Back', cue: 'Keep palms rotating upward as you sweep hands from hips overhead.' },
            { id: 'cal-wed-5', name: 'Side Plank Reach-Through', sets: 3, reps: '10 / side', workSec: 45, restSec: 40, muscles: 'Obliques · Shoulder Stability', cue: 'Thread top arm slowly under torso, then open chest wide.' }
          ]
        },
        {
          focus: 'Active Mobility & Handstand Prep',
          duration: 24,
          isRest: true,
          exercises: [
            { id: 'cal-thu-1', name: 'Wrist Warm-Up Circles & Rocks', sets: 2, reps: '60 sec', workSec: 60, restSec: 20, muscles: 'Wrists · Forearms', cue: 'Gently load palms forward, sideways, and backs of hands.' },
            { id: 'cal-thu-2', name: 'Wall Slide Angels', sets: 3, reps: '10 reps', workSec: 40, restSec: 30, muscles: 'Thoracic Spine · Shoulders', cue: 'Lower back and elbows graze wall throughout each slow rep.' },
            { id: 'cal-thu-3', name: 'Deep Squat Pry Hold', sets: 3, reps: '45 sec', workSec: 45, restSec: 30, muscles: 'Hips · Ankles', cue: 'Press elbows gently inside knees while keeping chest upright.' },
            { id: 'cal-thu-4', name: 'Chest-to-Wall Handstand Prep / Plank', sets: 3, reps: '30 sec', workSec: 30, restSec: 60, muscles: 'Shoulders · Core', cue: 'Push tall through shoulders; ribs tucked, breathe steadily.' }
          ]
        },
        {
          focus: 'Full-Body Athletic Flow',
          duration: 42,
          isRest: false,
          exercises: [
            { id: 'cal-fri-1', name: 'Archer or Wide Push-Ups', sets: 4, reps: '8–10 reps', workSec: 45, restSec: 60, muscles: 'Chest · Shoulders', cue: 'Shift weight smoothly to one side while keeping core tight.' },
            { id: 'cal-fri-2', name: 'Alternating Reverse Lunges', sets: 4, reps: '12 total', workSec: 45, restSec: 45, muscles: 'Legs · Glutes', cue: 'Soft landing, upright posture, drive through front heel.' },
            { id: 'cal-fri-3', name: 'Bear Crawl (Slow Control)', sets: 3, reps: '40 sec', workSec: 40, restSec: 45, muscles: 'Full Body · Core', cue: 'Knees hover 2 cm above floor; back stays completely flat.' },
            { id: 'cal-fri-4', name: 'Diamond Push-Ups', sets: 3, reps: '8–10 reps', workSec: 40, restSec: 60, muscles: 'Triceps · Inner Chest', cue: 'Elbows track backward; drop to knees if form fades.' },
            { id: 'cal-fri-5', name: 'L-Sit Tuck Hold (Floor/Chairs)', sets: 4, reps: '20 sec', workSec: 20, restSec: 50, muscles: 'Core · Hip Flexors · Arms', cue: 'Press shoulders down hard; lift knees tight to chest.' }
          ]
        },
        {
          focus: 'Core Sculpt & Conditioning',
          duration: 30,
          isRest: false,
          exercises: [
            { id: 'cal-sat-1', name: 'Mountain Climbers (Controlled)', sets: 4, reps: '40 sec', workSec: 40, restSec: 25, muscles: 'Core · Cardio', cue: 'Drive knees smoothly toward chest without bouncing hips.' },
            { id: 'cal-sat-2', name: 'Leg Raises (Lying)', sets: 3, reps: '12 reps', workSec: 40, restSec: 40, muscles: 'Lower Abs', cue: 'Keep lower back pinned down; lower slowly without touching floor.' },
            { id: 'cal-sat-3', name: 'Russian Twists', sets: 3, reps: '20 total', workSec: 40, restSec: 35, muscles: 'Obliques', cue: 'Rotate through ribcage, not just shoulders.' },
            { id: 'cal-sat-4', name: 'Jumping Jacks or Jump Rope', sets: 4, reps: '60 sec', workSec: 60, restSec: 30, muscles: 'Stamina · Conditioning', cue: 'Stay light on the balls of your feet with relaxed shoulders.' },
            { id: 'cal-sat-5', name: 'Hollow-to-Arch Rocks', sets: 3, reps: '30 sec', workSec: 30, restSec: 40, muscles: 'Gymnastic Core', cue: 'Maintain clean body tension with zero flopping.' }
          ]
        },
        {
          focus: 'Rest & Gentle Decompression',
          duration: 15,
          isRest: true,
          exercises: [
            { id: 'cal-sun-1', name: 'Easy Outdoor Walk', sets: 1, reps: '20–30 min', workSec: 1200, restSec: 0, muscles: 'Recovery · Circulation', cue: 'Keep pace conversational; focus on upright posture.' },
            { id: 'cal-sun-2', name: 'Cat-Cow Spinal Wave', sets: 2, reps: '10 slow reps', workSec: 60, restSec: 20, muscles: 'Spine', cue: 'Match inhale to arch, exhale to round vertebra by vertebra.' },
            { id: 'cal-sun-3', name: 'Child’s Pose Breathing', sets: 2, reps: '60 sec', workSec: 60, restSec: 15, muscles: 'Back · Shoulders', cue: 'Inhale 4s into ribs, exhale 6s to release tension.' }
          ]
        }
      ]
    },
    {
      id: 'weightloss',
      name: 'Weight Loss & Full-Body Toning',
      shortName: 'Fat Loss',
      badge: 'Metabolic',
      tagline: 'Crisp high-energy circuits to lean out and tone every muscle.',
      dailyTime: '30–40 min',
      daysPerWeek: '5–6 days',
      intensity: 'High',
      dailyTargets: { steps: '11,000', water: '3.0 L', caloriesNote: '300–500 kcal daily deficit' },
      week: [
        {
          focus: 'HIIT Full-Body Burn',
          duration: 32,
          isRest: false,
          exercises: [
            { id: 'wl-mon-1', name: 'High Knees March / Jog', sets: 4, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Cardio · Hip Flexors', cue: 'Pump arms briskly and keep torso tall.' },
            { id: 'wl-mon-2', name: 'Squat to Reach', sets: 4, reps: '45 sec', workSec: 45, restSec: 20, muscles: 'Legs · Glutes · Core', cue: 'Sit deep, explode onto toes (or jump softly) reaching overhead.' },
            { id: 'wl-mon-3', name: 'Incline or Floor Push-Ups', sets: 4, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Chest · Arms', cue: 'Steady continuous reps; prioritize clean straight line.' },
            { id: 'wl-mon-4', name: 'Mountain Climbers', sets: 4, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Abs · Conditioning', cue: 'Fast rhythm with hands planted directly under shoulders.' },
            { id: 'wl-mon-5', name: 'Plank Jacks (or Step-Outs)', sets: 3, reps: '40 sec', workSec: 40, restSec: 30, muscles: 'Core · Glutes', cue: 'Keep hips steady while hopping or stepping feet out.' }
          ]
        },
        {
          focus: 'Lower Body Tone & Glutes',
          duration: 35,
          isRest: false,
          exercises: [
            { id: 'wl-tue-1', name: 'Sumo Squats', sets: 4, reps: '15 reps', workSec: 45, restSec: 35, muscles: 'Inner Thighs · Glutes', cue: 'Toes turned slightly out; squeeze glutes at top.' },
            { id: 'wl-tue-2', name: 'Alternating Reverse Lunges', sets: 4, reps: '16 total', workSec: 50, restSec: 35, muscles: 'Quads · Glutes', cue: 'Keep front shin nearly vertical and core engaged.' },
            { id: 'wl-tue-3', name: 'Glute Bridge Pulses', sets: 3, reps: '20 reps', workSec: 45, restSec: 30, muscles: 'Glutes · Hamstrings', cue: 'Short controlled pulses at the top squeeze.' },
            { id: 'wl-tue-4', name: 'Curtsy Lunges', sets: 3, reps: '14 total', workSec: 45, restSec: 35, muscles: 'Side Glutes · Legs', cue: 'Step back diagonally while keeping hips squared forward.' },
            { id: 'wl-tue-5', name: 'Wall Sit', sets: 3, reps: '45 sec', workSec: 45, restSec: 40, muscles: 'Quads · Endurance', cue: 'Thighs parallel to ground; breathe calmly through the burn.' }
          ]
        },
        {
          focus: 'Upper Body Tone & Core',
          duration: 30,
          isRest: false,
          exercises: [
            { id: 'wl-wed-1', name: 'Shoulder Taps in Plank', sets: 4, reps: '40 sec', workSec: 40, restSec: 25, muscles: 'Shoulders · Core', cue: 'Feet wide for balance; minimize hip sway.' },
            { id: 'wl-wed-2', name: 'Push-Up to Downward Dog', sets: 3, reps: '10 reps', workSec: 45, restSec: 35, muscles: 'Upper Body · Mobility', cue: 'Flow smoothly from press into long shoulder stretch.' },
            { id: 'wl-wed-3', name: 'Shadow Boxing Combos', sets: 4, reps: '45 sec', workSec: 45, restSec: 20, muscles: 'Cardio · Arms · Core', cue: 'Light feet, crisp jabs and crosses, return hands to guard.' },
            { id: 'wl-wed-4', name: 'Tricep Dips', sets: 3, reps: '12 reps', workSec: 40, restSec: 35, muscles: 'Back of Arms', cue: 'Keep hips close to bench/chair edge.' },
            { id: 'wl-wed-5', name: 'Bicycle Crunches', sets: 3, reps: '45 sec', workSec: 45, restSec: 30, muscles: 'Abs · Obliques', cue: 'Slow deliberate twist; avoid pulling on your neck.' }
          ]
        },
        {
          focus: 'Low-Impact Walk & Stretch',
          duration: 30,
          isRest: true,
          exercises: [
            { id: 'wl-thu-1', name: 'Brisk Power Walk', sets: 1, reps: '25–30 min', workSec: 1500, restSec: 0, muscles: 'Fat Burn · Recovery', cue: 'Target a pace where talking is slightly breathy.' },
            { id: 'wl-thu-2', name: 'Standing Quad & Hip Stretch', sets: 2, reps: '40s / side', workSec: 40, restSec: 15, muscles: 'Hips · Thighs', cue: 'Tuck tailbone lightly to deepen front-hip release.' },
            { id: 'wl-thu-3', name: 'Hamstring Forward Fold', sets: 2, reps: '45 sec', workSec: 45, restSec: 15, muscles: 'Hamstrings · Back', cue: 'Hinge at hips with soft knees.' }
          ]
        },
        {
          focus: 'Tabata Metabolic Sweat',
          duration: 28,
          isRest: false,
          exercises: [
            { id: 'wl-fri-1', name: 'Step-Back Burpees (No Jump OK)', sets: 4, reps: '35 sec', workSec: 35, restSec: 25, muscles: 'Full Body Burn', cue: 'Consistent tempo—focus on smooth breathing.' },
            { id: 'wl-fri-2', name: 'Skater Steps / Hops', sets: 4, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Glutes · Cardio', cue: 'Soft lateral landings with chest lifted.' },
            { id: 'wl-fri-3', name: 'Fast Bodyweight Squats', sets: 4, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Legs · Heart Rate', cue: 'Full hip extension at top of every rep.' },
            { id: 'wl-fri-4', name: 'Flutter Kicks', sets: 3, reps: '40 sec', workSec: 40, restSec: 25, muscles: 'Lower Core', cue: 'Press lower back flat; small brisk kicks.' }
          ]
        },
        {
          focus: 'Sculpt & Sweat Saturday',
          duration: 36,
          isRest: false,
          exercises: [
            { id: 'wl-sat-1', name: 'Jumping Jacks', sets: 4, reps: '50 sec', workSec: 50, restSec: 20, muscles: 'Cardio', cue: 'Full overhead clap, soft ankles.' },
            { id: 'wl-sat-2', name: 'Inchworm Walkouts', sets: 3, reps: '10 reps', workSec: 45, restSec: 30, muscles: 'Core · Shoulders · Hamstrings', cue: 'Walk hands out to plank, pause 1s, walk back up.' },
            { id: 'wl-sat-3', name: 'Lateral Lunges', sets: 3, reps: '14 total', workSec: 45, restSec: 30, muscles: 'Inner/Outer Thighs', cue: 'Keep trailing leg straight and chest proud.' },
            { id: 'wl-sat-4', name: 'Forearm Plank Hold', sets: 3, reps: '50 sec', workSec: 50, restSec: 30, muscles: 'Core · Stability', cue: 'Squeeze glutes and quads; draw belly button gently in.' }
          ]
        },
        {
          focus: 'Rest & Reset',
          duration: 15,
          isRest: true,
          exercises: [
            { id: 'wl-sun-1', name: 'Relaxed Step Walk', sets: 1, reps: '20 min', workSec: 1200, restSec: 0, muscles: 'Recovery', cue: 'Keep your streak alive with light easy movement.' },
            { id: 'wl-sun-2', name: 'Full-Body Gentle Stretch', sets: 2, reps: '60 sec', workSec: 60, restSec: 15, muscles: 'Whole Body', cue: 'Slow nasal breaths to lower stress.' }
          ]
        }
      ]
    },
    {
      id: 'strength',
      name: 'Muscle Building & Strength',
      shortName: 'Strength',
      badge: 'Hypertrophy',
      tagline: 'Progressive volume & controlled reps to build solid shape.',
      dailyTime: '45–55 min',
      daysPerWeek: '5 days',
      intensity: 'High',
      dailyTargets: { steps: '8,000', water: '3.2 L', caloriesNote: 'High protein · slight surplus or recomp' },
      week: [
        {
          focus: 'Push — Chest, Shoulders & Triceps',
          duration: 48,
          isRest: false,
          exercises: [
            { id: 'str-mon-1', name: 'Push-Ups (Weighted/Slow)', sets: 4, reps: '8–12 reps', workSec: 50, restSec: 75, muscles: 'Chest · Front Delts', cue: 'Use backpack/dumbbells if available; 3s lowering phase.' },
            { id: 'str-mon-2', name: 'Overhead Press / Pike Press', sets: 4, reps: '8–10 reps', workSec: 45, restSec: 75, muscles: 'Shoulders · Triceps', cue: 'Brace abs tightly so lower back does not arch.' },
            { id: 'str-mon-3', name: 'Incline / Decline Chest Press', sets: 3, reps: '10–12 reps', workSec: 45, restSec: 60, muscles: 'Upper Chest', cue: 'Full deep stretch at bottom, controlled lockout.' },
            { id: 'str-mon-4', name: 'Lateral Raises (or Band)', sets: 3, reps: '12–15 reps', workSec: 40, restSec: 45, muscles: 'Side Delts', cue: 'Lead with elbows slightly forward; pause 1s at shoulder height.' },
            { id: 'str-mon-5', name: 'Overhead Tricep Extensions / Dips', sets: 3, reps: '12 reps', workSec: 45, restSec: 50, muscles: 'Triceps', cue: 'Keep elbows tucked close to ears or torso.' }
          ]
        },
        {
          focus: 'Pull — Back, Rear Delts & Biceps',
          duration: 46,
          isRest: false,
          exercises: [
            { id: 'str-tue-1', name: 'Rows (Dumbbell / Table / Band)', sets: 4, reps: '10–12 reps', workSec: 50, restSec: 75, muscles: 'Lats · Mid-Back', cue: 'Pull elbows back toward hips and squeeze blades for 1s.' },
            { id: 'str-tue-2', name: 'Pull-Ups or Assisted Negatives', sets: 4, reps: '6–8 reps', workSec: 45, restSec: 90, muscles: 'Lats · Biceps', cue: 'Lower slowly over 4 seconds if building up to full reps.' },
            { id: 'str-tue-3', name: 'Rear Delt Fly / Reverse Angels', sets: 3, reps: '15 reps', workSec: 45, restSec: 45, muscles: 'Rear Delts · Posture', cue: 'Focus on wide chest and zero neck shrugging.' },
            { id: 'str-tue-4', name: 'Bicep Curls (or Chin-Up Holds)', sets: 3, reps: '12 reps', workSec: 45, restSec: 50, muscles: 'Biceps', cue: 'Pin elbows to ribs; full slow extension on every rep.' },
            { id: 'str-tue-5', name: 'Dead Bug Core Brace', sets: 3, reps: '12 total', workSec: 45, restSec: 40, muscles: 'Core Stability', cue: 'Exhale hard as opposite arm and leg reach long.' }
          ]
        },
        {
          focus: 'Legs — Quads, Hamstrings & Glutes',
          duration: 50,
          isRest: false,
          exercises: [
            { id: 'str-wed-1', name: 'Goblet / Tempo Squats', sets: 4, reps: '10–12 reps', workSec: 55, restSec: 90, muscles: 'Quads · Glutes', cue: 'Pause 2 seconds at the bottom for maximum muscle tension.' },
            { id: 'str-wed-2', name: 'Romanian Deadlifts (Weighted/1-Leg)', sets: 4, reps: '10 / leg or 12', workSec: 50, restSec: 75, muscles: 'Hamstrings · Glutes', cue: 'Push hips straight back with a flat neutral spine.' },
            { id: 'str-wed-3', name: 'Walking or Split Lunges', sets: 3, reps: '10 / leg', workSec: 55, restSec: 60, muscles: 'Quads · Glutes', cue: 'Controlled knee descent; drive cleanly through front foot.' },
            { id: 'str-wed-4', name: 'Hip Thrusts / Elevated Bridges', sets: 3, reps: '15 reps', workSec: 45, restSec: 60, muscles: 'Glutes', cue: 'Hold peak contraction for 2 full seconds.' },
            { id: 'str-wed-5', name: 'Single-Leg Calf Raises', sets: 4, reps: '15 / leg', workSec: 45, restSec: 35, muscles: 'Calves', cue: 'Deep bottom stretch for stronger calf shape.' }
          ]
        },
        {
          focus: 'Active Recovery & Core',
          duration: 20,
          isRest: true,
          exercises: [
            { id: 'str-thu-1', name: 'Light Walk or Cycling', sets: 1, reps: '20 min', workSec: 1200, restSec: 0, muscles: 'Recovery', cue: 'Brings blood flow to sore muscles without fatigue.' },
            { id: 'str-thu-2', name: 'Thoracic Open-Book Rotations', sets: 2, reps: '10 / side', workSec: 45, restSec: 20, muscles: 'Upper Back', cue: 'Keep knees pinned together as shoulder rotates open.' },
            { id: 'str-thu-3', name: '90/90 Hip Switches', sets: 2, reps: '12 total', workSec: 45, restSec: 20, muscles: 'Hips', cue: 'Smooth controlled rotation with upright spine.' }
          ]
        },
        {
          focus: 'Upper Body Density',
          duration: 45,
          isRest: false,
          exercises: [
            { id: 'str-fri-1', name: 'Close-Grip Push-Ups', sets: 4, reps: '10–12 reps', workSec: 45, restSec: 60, muscles: 'Triceps · Chest', cue: 'Elbows brush ribs on the way down.' },
            { id: 'str-fri-2', name: 'Single-Arm Rows', sets: 4, reps: '10 / side', workSec: 50, restSec: 60, muscles: 'Lats · Core', cue: 'Resist twisting through torso.' },
            { id: 'str-fri-3', name: 'Deficit / Feet-Elevated Push-Ups', sets: 3, reps: '10 reps', workSec: 45, restSec: 60, muscles: 'Upper Chest · Delts', cue: 'Deep clean range of motion.' },
            { id: 'str-fri-4', name: 'Hammer Curls / Isometric Hold', sets: 3, reps: '12 reps', workSec: 40, restSec: 45, muscles: 'Brachialis · Forearms', cue: 'Thumbs up, steady tempo.' }
          ]
        },
        {
          focus: 'Lower Power & Core',
          duration: 42,
          isRest: false,
          exercises: [
            { id: 'str-sat-1', name: 'Pause Squats', sets: 4, reps: '12 reps', workSec: 50, restSec: 70, muscles: 'Quads · Glutes', cue: 'Hold bottom for 2 full seconds without relaxing.' },
            { id: 'str-sat-2', name: 'Glute Ham / Towel Leg Curls', sets: 3, reps: '10 reps', workSec: 45, restSec: 60, muscles: 'Hamstrings', cue: 'Slide heels slowly out, pull tightly back under hips.' },
            { id: 'str-sat-3', name: 'Step-Ups (Knee High)', sets: 3, reps: '10 / leg', workSec: 50, restSec: 55, muscles: 'Glutes · Balance', cue: 'No bouncing off the back foot.' },
            { id: 'str-sat-4', name: 'Plank with Reach', sets: 3, reps: '12 total', workSec: 45, restSec: 40, muscles: 'Abs · Shoulders', cue: 'Keep hips frozen flat.' }
          ]
        },
        {
          focus: 'Muscle Growth Rest Day',
          duration: 15,
          isRest: true,
          exercises: [
            { id: 'str-sun-1', name: 'Protein + Sleep Focus', sets: 1, reps: '7–9h sleep', workSec: 60, restSec: 0, muscles: 'Full Recovery', cue: 'Muscles grow during rest—hydrate well and hit daily protein.' },
            { id: 'str-sun-2', name: 'Gentle Full-Body Stretch', sets: 2, reps: '60 sec', workSec: 60, restSec: 15, muscles: 'Mobility', cue: 'Ease stiffness in chest, hips, and calves.' }
          ]
        }
      ]
    },
    {
      id: 'flexibility',
      name: 'Flexibility, Core & Posture',
      shortName: 'Mobility',
      badge: 'Daily Flow',
      tagline: 'Fluid gymnastic range, strong deep core & tall confident posture.',
      dailyTime: '20–28 min',
      daysPerWeek: '7 days',
      intensity: 'Low–Moderate',
      dailyTargets: { steps: '7,500', water: '2.5 L', caloriesNote: 'Balanced whole foods & hydration' },
      week: [
        {
          focus: 'Spine Mobility & Core Alignment',
          duration: 24,
          isRest: false,
          exercises: [
            { id: 'flx-mon-1', name: 'Cat-Cow Flowing Waves', sets: 2, reps: '12 slow reps', workSec: 60, restSec: 15, muscles: 'Full Spine', cue: 'Initiate every wave from tailbone to neck.' },
            { id: 'flx-mon-2', name: 'Thread the Needle', sets: 2, reps: '45s / side', workSec: 45, restSec: 15, muscles: 'Thoracic · Shoulders', cue: 'Rest temple lightly and breathe into upper back.' },
            { id: 'flx-mon-3', name: 'Dead Bug Alignment Holds', sets: 3, reps: '40 sec', workSec: 40, restSec: 25, muscles: 'Transverse Abs', cue: 'Lower back stays heavy on the mat.' },
            { id: 'flx-mon-4', name: 'Bird-Dog Reach & Hold', sets: 3, reps: '8 / side', workSec: 45, restSec: 25, muscles: 'Lower Back · Posture', cue: 'Hold 3 full seconds in a razor-straight line.' }
          ]
        },
        {
          focus: 'Hip Openers & Hamstrings',
          duration: 25,
          isRest: false,
          exercises: [
            { id: 'flx-tue-1', name: 'World’s Greatest Stretch', sets: 2, reps: '5 / side', workSec: 60, restSec: 15, muscles: 'Hips · T-Spine · Hamstrings', cue: 'Open elbow toward ceiling on each lunge.' },
            { id: 'flx-tue-2', name: 'Kneeling Hip Flexor Lunge', sets: 2, reps: '60s / side', workSec: 60, restSec: 15, muscles: 'Hip Flexors', cue: 'Gently squeeze back glute to unlock front hip.' },
            { id: 'flx-tue-3', name: 'Seated Forward Fold', sets: 3, reps: '45 sec', workSec: 45, restSec: 20, muscles: 'Hamstrings · Calves', cue: 'Lengthen chest forward instead of rounding upper back.' },
            { id: 'flx-tue-4', name: 'Hollow Hold (Gentle Tuck)', sets: 3, reps: '30 sec', workSec: 30, restSec: 30, muscles: 'Deep Core', cue: 'Build clean pelvic control.' }
          ]
        },
        {
          focus: 'Shoulder Opening & Gymnastic Line',
          duration: 22,
          isRest: false,
          exercises: [
            { id: 'flx-wed-1', name: 'Wall Chest & Shoulder Opener', sets: 2, reps: '50s / side', workSec: 50, restSec: 15, muscles: 'Chest · Front Delts', cue: 'Keep ribs soft and breathe steadily.' },
            { id: 'flx-wed-2', name: 'Puppy Pose (Heart Melter)', sets: 3, reps: '45 sec', workSec: 45, restSec: 20, muscles: 'Shoulders · Lats', cue: 'Hips stacked over knees; sink sternum lightly toward mat.' },
            { id: 'flx-wed-3', name: 'Wall Slide Angels', sets: 3, reps: '12 reps', workSec: 45, restSec: 25, muscles: 'Scapular Control', cue: 'Slow vertical glides with tucked chin.' },
            { id: 'flx-wed-4', name: 'Side Plank Hold', sets: 2, reps: '35s / side', workSec: 35, restSec: 25, muscles: 'Obliques · Shoulders', cue: 'Lift top hip slightly toward ceiling.' }
          ]
        },
        {
          focus: 'Deep Core & Balance Flow',
          duration: 24,
          isRest: false,
          exercises: [
            { id: 'flx-thu-1', name: 'Arabesque Balance Hold', sets: 3, reps: '30s / leg', workSec: 30, restSec: 25, muscles: 'Ankles · Glutes · Core', cue: 'Soft gaze at one fixed floor point for rock-solid stillness.' },
            { id: 'flx-thu-2', name: 'Boat Pose Hold', sets: 3, reps: '30 sec', workSec: 30, restSec: 30, muscles: 'Abs · Hip Flexors', cue: 'Chest lifted tall; bent knees are great.' },
            { id: 'flx-thu-3', name: 'Glute Bridge March', sets: 3, reps: '12 total', workSec: 45, restSec: 30, muscles: 'Pelvic Stability', cue: 'Keep hips completely level when lifting one knee.' },
            { id: 'flx-thu-4', name: 'Supine Twist Release', sets: 2, reps: '45s / side', workSec: 45, restSec: 10, muscles: 'Spine · Hips', cue: 'Both shoulders heavy toward the floor.' }
          ]
        },
        {
          focus: 'Splits Prep & Lower Mobility',
          duration: 26,
          isRest: false,
          exercises: [
            { id: 'flx-fri-1', name: 'Frog Stretch', sets: 2, reps: '60 sec', workSec: 60, restSec: 20, muscles: 'Adductors · Inner Hips', cue: 'Breathe gently into tightness—never force.' },
            { id: 'flx-fri-2', name: 'Half-Split Hamstring Slide', sets: 2, reps: '50s / side', workSec: 50, restSec: 15, muscles: 'Hamstrings', cue: 'Flex front toes back toward shin.' },
            { id: 'flx-fri-3', name: 'Butterfly Fold', sets: 3, reps: '45 sec', workSec: 45, restSec: 15, muscles: 'Groin · Hips', cue: 'Soles together, tall spine hinging smoothly.' },
            { id: 'flx-fri-4', name: 'Deep Squat Hold', sets: 2, reps: '60 sec', workSec: 60, restSec: 25, muscles: 'Ankles · Knees · Hips', cue: 'Weight distributed evenly through whole foot.' }
          ]
        },
        {
          focus: 'Posture Reset & Back Care',
          duration: 22,
          isRest: false,
          exercises: [
            { id: 'flx-sat-1', name: 'Chin Tucks (Wall)', sets: 3, reps: '10 slow reps', workSec: 35, restSec: 20, muscles: 'Deep Neck Flexors', cue: 'Slide head softly straight back without tilting.' },
            { id: 'flx-sat-2', name: 'Prone Y-T-W Raises', sets: 3, reps: '8 each', workSec: 50, restSec: 30, muscles: 'Upper Back · Shoulders', cue: 'Thumbs up, squeeze between shoulder blades.' },
            { id: 'flx-sat-3', name: 'Cobra / Baby Backbend', sets: 3, reps: '35 sec', workSec: 35, restSec: 25, muscles: 'Chest · Spine', cue: 'Lengthen forward more than backward.' },
            { id: 'flx-sat-4', name: 'Forearm Plank Breathing', sets: 3, reps: '40 sec', workSec: 40, restSec: 25, muscles: 'Core Brace', cue: 'Steady calm breath under tension.' }
          ]
        },
        {
          focus: 'Restorative Breath & Flow',
          duration: 18,
          isRest: true,
          exercises: [
            { id: 'flx-sun-1', name: 'Child’s Pose to Cobra Flow', sets: 2, reps: '6 slow flows', workSec: 60, restSec: 15, muscles: 'Full Spine', cue: 'Smooth fluid rhythm matching breath.' },
            { id: 'flx-sun-2', name: 'Legs Up the Wall', sets: 1, reps: '5 min', workSec: 300, restSec: 0, muscles: 'Recovery · Circulation', cue: 'Closes the week with calm nervous system recovery.' },
            { id: 'flx-sun-3', name: 'Box Breathing (4-4-4-4)', sets: 1, reps: '3 min', workSec: 180, restSec: 0, muscles: 'Mind · Recovery', cue: 'Inhale 4s, hold 4s, exhale 4s, hold 4s.' }
          ]
        }
      ]
    },
    {
      id: 'beginner',
      name: 'General Daily Fitness (Beginner)',
      shortName: 'Beginner',
      badge: 'Gentle Start',
      tagline: 'Simple, achievable daily movement to feel lighter and stronger.',
      dailyTime: '15–22 min',
      daysPerWeek: '5–6 days',
      intensity: 'Easy–Moderate',
      dailyTargets: { steps: '7,000', water: '2.2 L', caloriesNote: 'Focus on regular meals & protein' },
      week: [
        {
          focus: 'Full-Body Foundations',
          duration: 18,
          isRest: false,
          exercises: [
            { id: 'beg-mon-1', name: 'Marching in Place', sets: 2, reps: '60 sec', workSec: 60, restSec: 20, muscles: 'Warm-Up · Cardio', cue: 'Swing arms loosely and lift knees comfortably.' },
            { id: 'beg-mon-2', name: 'Chair Squats', sets: 3, reps: '10 reps', workSec: 40, restSec: 40, muscles: 'Legs · Glutes', cue: 'Lightly tap chair with hips, then stand tall.' },
            { id: 'beg-mon-3', name: 'Wall or Incline Push-Ups', sets: 3, reps: '8–10 reps', workSec: 40, restSec: 45, muscles: 'Chest · Arms', cue: 'Hands slightly wider than shoulders, straight body.' },
            { id: 'beg-mon-4', name: 'Glute Bridges', sets: 3, reps: '12 reps', workSec: 40, restSec: 35, muscles: 'Glutes · Lower Back', cue: 'Press through heels and lift hips softly.' },
            { id: 'beg-mon-5', name: 'Standing Side Bends', sets: 2, reps: '10 / side', workSec: 40, restSec: 20, muscles: 'Waist · Mobility', cue: 'Slide hand smoothly down side of thigh.' }
          ]
        },
        {
          focus: 'Walk & Core Confidence',
          duration: 20,
          isRest: false,
          exercises: [
            { id: 'beg-tue-1', name: 'Steady Walk', sets: 1, reps: '12–15 min', workSec: 720, restSec: 0, muscles: 'Stamina · Mood', cue: 'Comfortable pace outside or around the room.' },
            { id: 'beg-tue-2', name: 'Knee Plank Hold', sets: 3, reps: '25 sec', workSec: 25, restSec: 35, muscles: 'Core', cue: 'Straight line from head to knees.' },
            { id: 'beg-tue-3', name: 'Bird-Dog (Slow)', sets: 2, reps: '8 / side', workSec: 40, restSec: 30, muscles: 'Back · Balance', cue: 'Lift opposite hand and foot calmly without wobbling.' }
          ]
        },
        {
          focus: 'Upper Body & Posture',
          duration: 18,
          isRest: false,
          exercises: [
            { id: 'beg-wed-1', name: 'Arm Circles (Forward & Back)', sets: 2, reps: '40 sec', workSec: 40, restSec: 20, muscles: 'Shoulders', cue: 'Smooth controlled circles, gradually bigger.' },
            { id: 'beg-wed-2', name: 'Counter / Wall Push-Ups', sets: 3, reps: '10 reps', workSec: 40, restSec: 40, muscles: 'Chest · Triceps', cue: 'Keep shoulders away from ears.' },
            { id: 'beg-wed-3', name: 'Wall Angels', sets: 3, reps: '8 reps', workSec: 40, restSec: 30, muscles: 'Upper Back · Posture', cue: 'Gently open chest and glide arms vertically.' },
            { id: 'beg-wed-4', name: 'Seated Good Mornings', sets: 2, reps: '12 reps', workSec: 40, restSec: 30, muscles: 'Back · Core', cue: 'Hinge slightly forward with a proud chest.' }
          ]
        },
        {
          focus: 'Gentle Stretch & Recharge',
          duration: 15,
          isRest: true,
          exercises: [
            { id: 'beg-thu-1', name: 'Neck & Shoulder Rolls', sets: 2, reps: '45 sec', workSec: 45, restSec: 15, muscles: 'Neck · Traps', cue: 'Slow, smooth circles to melt desk tension.' },
            { id: 'beg-thu-2', name: 'Cat-Cow Stretch', sets: 2, reps: '10 slow reps', workSec: 50, restSec: 15, muscles: 'Spine', cue: 'Move gently with each breath.' },
            { id: 'beg-thu-3', name: 'Seated Hamstring Reach', sets: 2, reps: '40s / side', workSec: 40, restSec: 15, muscles: 'Hamstrings', cue: 'Feel a mild pleasant stretch—never pain.' }
          ]
        },
        {
          focus: 'Lower Body Energy',
          duration: 18,
          isRest: false,
          exercises: [
            { id: 'beg-fri-1', name: 'Sit-to-Stand Squats', sets: 3, reps: '12 reps', workSec: 45, restSec: 40, muscles: 'Legs · Glutes', cue: 'Steady pace; stand tall every rep.' },
            { id: 'beg-fri-2', name: 'Supported Reverse Lunges', sets: 2, reps: '8 / leg', workSec: 45, restSec: 40, muscles: 'Legs · Balance', cue: 'Hold a chair or wall lightly for confidence.' },
            { id: 'beg-fri-3', name: 'Standing Calf Raises', sets: 3, reps: '15 reps', workSec: 40, restSec: 30, muscles: 'Calves · Ankles', cue: 'Smooth lift and lower.' },
            { id: 'beg-fri-4', name: 'Step-Touch Side Steps', sets: 3, reps: '45 sec', workSec: 45, restSec: 25, muscles: 'Cardio', cue: 'Fun light rhythm to lift heart rate.' }
          ]
        },
        {
          focus: 'Light Full-Body Circuit',
          duration: 20,
          isRest: false,
          exercises: [
            { id: 'beg-sat-1', name: 'Marching Knee Raises', sets: 3, reps: '45 sec', workSec: 45, restSec: 20, muscles: 'Cardio · Core', cue: 'Keep chest tall.' },
            { id: 'beg-sat-2', name: 'Wall Push-Ups', sets: 3, reps: '10 reps', workSec: 40, restSec: 35, muscles: 'Upper Body', cue: 'Build strength gently every week.' },
            { id: 'beg-sat-3', name: 'Glute Bridge Hold', sets: 3, reps: '30 sec', workSec: 30, restSec: 30, muscles: 'Glutes · Back', cue: 'Hold squeeze calmly.' },
            { id: 'beg-sat-4', name: 'Side-Lying Leg Lifts', sets: 2, reps: '12 / side', workSec: 45, restSec: 25, muscles: 'Outer Hips', cue: 'Slow up and down.' }
          ]
        },
        {
          focus: 'Rest & Daily Habit Walk',
          duration: 15,
          isRest: true,
          exercises: [
            { id: 'beg-sun-1', name: 'Easy 15-Minute Walk', sets: 1, reps: '15 min', workSec: 900, restSec: 0, muscles: 'Habit · Energy', cue: 'Celebrate completing your week!' },
            { id: 'beg-sun-2', name: 'Deep Breathing', sets: 2, reps: '60 sec', workSec: 60, restSec: 15, muscles: 'Calm · Reset', cue: 'Slow inhale through nose, long sigh out.' }
          ]
        }
      ]
    }
  ]
};
