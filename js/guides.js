// Munawwir — Exercise demo image mapping & step-by-step "How to Do" guides
// Matches every exercise in js/data.js to its local illustration and detailed form breakdown.

window.MUNAWWIR_GUIDES = (function () {
  const TEMPLATES = {
    pushup: {
      image: 'images/pushup.jpg',
      category: 'Push / Upper Body',
      steps: [
        'Start in a high plank with palms flat just outside shoulder width and fingers spread for grip.',
        'Brace your core, squeeze your glutes, and keep a straight rigid line from head to heels.',
        'Lower your chest under control with elbows angled roughly 45° from your ribs until chest nears the floor.',
        'Press firmly through your palms to return to full straight-arm lockout without letting your hips sag.'
      ],
      breathing: 'Inhale slowly on the way down; exhale sharply as you press back up.',
      avoid: 'Flaring elbows out to 90° or dropping your lower back/hips toward the ground.'
    },
    pike: {
      image: 'images/pike-handstand.jpg',
      category: 'Overhead / Shoulders',
      steps: [
        'Begin in a high plank and walk your feet closer to your hands so your hips lift high into an inverted V.',
        'Keep your spine long, head relaxed between your arms, and press tall through your shoulders.',
        'Bend your elbows smoothly, guiding the crown of your head slightly forward of your fingertips.',
        'Pause briefly near the bottom and drive strongly back up until arms are straight and ears sit between biceps.'
      ],
      breathing: 'Inhale as you lower your head; exhale as you push tall through the shoulders.',
      avoid: 'Flaring elbows wide or lowering your head straight between your hands instead of forward.'
    },
    dips: {
      image: 'images/dips-arms.jpg',
      category: 'Arms & Triceps',
      steps: [
        'Grip the edge of a sturdy chair, bench, or raised surface behind you (or hold light weights/bands for curls & raises).',
        'Keep your chest lifted, shoulders pulled down away from your ears, and core gently braced.',
        'Lower steadily until your elbows reach about a 90° angle (or curl/raise smoothly through full range).',
        'Drive through the heels of your palms and squeeze your triceps or target arm muscle at the top.'
      ],
      breathing: 'Inhale on the lowering phase; exhale on the press or lift.',
      avoid: 'Shrugging your shoulders up into your neck or using jerky momentum.'
    },
    squat: {
      image: 'images/squat.jpg',
      category: 'Lower Body / Quads & Glutes',
      steps: [
        'Stand tall with feet slightly wider than shoulder width and toes turned gently outward.',
        'Brace your belly and sit your hips back and down as if lowering onto a low chair.',
        'Keep your chest proud, heels planted flat, and knees tracking over your middle toes.',
        'Press firmly through the whole foot to stand all the way up and squeeze your glutes gently.'
      ],
      breathing: 'Inhale as you lower into the squat; exhale as you drive upward.',
      avoid: 'Letting knees cave inward or lifting your heels off the floor.'
    },
    lunge: {
      image: 'images/lunge.jpg',
      category: 'Unilateral Legs / Glutes',
      steps: [
        'Stand tall with feet hip-width apart and gaze fixed straight ahead for balance.',
        'Step one foot backward (or laterally/diagonally as cued) and lower softly until both knees approach 90°.',
        'Keep your front shin steady, front heel rooted, and torso upright throughout the rep.',
        'Drive through your front heel to return to the starting stance, then repeat on the opposite leg.'
      ],
      breathing: 'Inhale smoothly as you lower; exhale strongly as you step back up.',
      avoid: 'Slamming the back knee on the floor or leaning too far forward over the front thigh.'
    },
    bridge: {
      image: 'images/bridge.jpg',
      category: 'Posterior Chain / Glutes',
      steps: [
        'Lie flat on your back with knees bent, feet flat on the floor hip-width apart (or hinge forward for deadlifts).',
        'Tuck your pelvis slightly so your lower back rests neutral and engage your core.',
        'Drive down through your heels to lift your hips until shoulders, hips, and knees form one straight line.',
        'Squeeze your glutes firmly for 1–2 seconds at the top, then lower slowly with control.'
      ],
      breathing: 'Exhale as you drive your hips up; inhale slowly as you lower down.',
      avoid: 'Over-arching your lower back at the top instead of squeezing the glutes.'
    },
    row: {
      image: 'images/row-pull.jpg',
      category: 'Pull / Upper Back',
      steps: [
        'Grip a sturdy bar, table edge, band, or light weight with a straight neutral spine and braced core.',
        'Initiate the pull by drawing your shoulder blades down and back away from your ears.',
        'Pull your elbows smoothly back toward your ribs until your chest nears the target line.',
        'Pause for a full squeeze between your shoulder blades, then extend arms slowly with control.'
      ],
      breathing: 'Exhale as you pull your chest/elbows back; inhale as you lower or extend.',
      avoid: 'Rounding your upper back or yanking with your lower back and momentum.'
    },
    plank: {
      image: 'images/plank.jpg',
      category: 'Core Stability / Line',
      steps: [
        'Set forearms or palms directly beneath your shoulders with legs extended straight behind you.',
        'Tuck your tailbone lightly, squeeze quads and glutes, and push the floor away to fill between shoulder blades.',
        'Hold your gaze just ahead of your hands so your neck stays long and aligned with your spine.',
        'Maintain calm, steady shallow breaths while keeping zero sag or pike in your hips.'
      ],
      breathing: 'Breathe steadily through your nose—never hold your breath during a plank.',
      avoid: 'Dropping your hips toward the mat or letting your lower back pinch.'
    },
    core: {
      image: 'images/core-hollow.jpg',
      category: 'Gymnastic Core / Abs',
      steps: [
        'Lie flat on your back and press your entire lower back firmly down into the floor—zero gap beneath your spine.',
        'Tuck your ribs down toward your pelvis and lift your shoulder blades gently off the mat.',
        'Extend arms and legs into the cued position (tucked, extended, or alternating) while keeping lower back pinned.',
        'Move smoothly and stop or bend knees immediately if your lower back begins to arch off the floor.'
      ],
      breathing: 'Take tight, steady breaths while keeping deep abdominal bracing active.',
      avoid: 'Pulling on your neck or letting your lower back pop up off the ground.'
    },
    balance: {
      image: 'images/balance-arabesque.jpg',
      category: 'Balance & Gymnastic Line',
      steps: [
        'Stand tall on your supporting leg with a soft micro-bend in the knee and pick a fixed spot on the floor to focus on.',
        'Hinge smoothly at the hips while sweeping your opposite leg straight back behind you.',
        'Reach your arms long forward (or keep hands poised for balance) to create one graceful straight line.',
        'Hold steady with quiet breath, then return tall with full control before switching sides.'
      ],
      breathing: 'Slow, smooth nasal breaths help lock in balance and reduce wobbling.',
      avoid: 'Opening the lifted hip sideways or locking the standing knee rigidly.'
    },
    cardio: {
      image: 'images/cardio.jpg',
      category: 'Conditioning / Heart Rate',
      steps: [
        'Start light on the balls of your feet or hands with shoulders relaxed and core lightly braced.',
        'Drive each rep at a crisp, sustainable rhythm while keeping your posture upright and clean.',
        'Land softly every time to protect ankles, knees, and wrists while building athletic stamina.',
        'Maintain consistent pace for the full work interval, then shake out limbs during your rest.'
      ],
      breathing: 'Rhythmic exhale on each effort beat—stay loose and avoid holding your breath.',
      avoid: 'Bouncing hips wildly or letting form collapse as your heart rate climbs.'
    },
    mobility: {
      image: 'images/mobility-stretch.jpg',
      category: 'Mobility & Recovery',
      steps: [
        'Ease gently into the stretch or wave until you feel a comfortable, smooth pull—never sharp pain.',
        'Align your spine tall and let your shoulders soften down away from your ears.',
        'Hold the position or flow smoothly through each repetition, letting tension melt slightly deeper each exhale.',
        'Exit slowly with control before switching sides or resting.'
      ],
      breathing: 'Inhale slowly for 4 seconds through the nose; exhale for 5–6 seconds to release tension.',
      avoid: 'Bouncing aggressively in a stretch or holding your breath.'
    }
  };

  function detectKey(name, muscles = '') {
    const n = `${name} ${muscles}`.toLowerCase();
    if (/pike|handstand|overhead press|wall chest/.test(n)) return 'pike';
    if (/push-up|push up/.test(n)) return 'pushup';
    if (/dip|tricep|curl|lateral raise|arm circle/.test(n)) return 'dips';
    if (/lunge|split squat|step-up|skater/.test(n)) return 'lunge';
    if (/squat|wall sit/.test(n)) return 'squat';
    if (/bridge|hip thrust|deadlift|leg curl/.test(n)) return 'bridge';
    if (/row|pull-up|hang|superman|snow angel|y-t-w|rear delt/.test(n)) return 'row';
    if (/arabesque|calf|bird-dog|side bend/.test(n)) return 'balance';
    if (/plank|bear crawl|inchworm|shoulder tap/.test(n)) return 'plank';
    if (/hollow|l-sit|boat|dead bug|leg raise|flutter|bicycle|russian twist/.test(n)) return 'core';
    if (/climber|high knee|jumping jack|jump rope|burpee|shadow box|march|step-touch|walk|cycling/.test(n)) return 'cardio';
    return 'mobility';
  }

  function getGuide(exercise) {
    const key = detectKey(exercise.name, exercise.muscles);
    const base = TEMPLATES[key] || TEMPLATES.mobility;
    return {
      key,
      image: base.image,
      category: base.category,
      steps: base.steps,
      breathing: base.breathing,
      avoid: base.avoid
    };
  }

  return { getGuide, TEMPLATES };
})();
