const MOVES = {
  "squat": {
    "name": "Bodyweight squat",
    "group": "lower",
    "equip": "No equipment",
    "muscles": "Quadriceps and glutes; trunk for balance.",
    "purpose": "Practice sitting and standing under control.",
    "steps": [
      "Stand with feet comfortably apart.",
      "Bend hips and knees together and keep heels grounded.",
      "Stand through your whole foot."
    ],
    "cue": "Use a stable chair behind you as a depth target.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/",
    "level": "beginner"
  },
  "hinge": {
    "name": "Hip hinge",
    "group": "lower",
    "equip": "No equipment",
    "muscles": "Glutes and hamstrings; trunk stabilizers.",
    "purpose": "Learn the hip-folding pattern used in deadlifts.",
    "steps": [
      "Soften your knees.",
      "Send the hips back and let your torso tip forward.",
      "Stand tall without leaning back."
    ],
    "cue": "Don’t turn the hinge into a deep squat.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/33/hip-hinge/",
    "level": "beginner"
  },
  "wall": {
    "name": "Wall push-up",
    "group": "upper",
    "equip": "Stable wall",
    "muscles": "Chest, triceps and shoulders.",
    "purpose": "Learn the pressing pattern with less load than a floor push-up.",
    "steps": [
      "Place palms on a stable wall near shoulder height.",
      "Bend elbows and bring the chest toward the wall.",
      "Press away with your body in one line."
    ],
    "cue": "Move closer if your back sags or your head leads.",
    "source": "https://monument.health/mayo-clinic-health-information-library/article/?mayo-id=VID-20084674",
    "level": "beginner"
  },
  "bridge": {
    "name": "Glute bridge",
    "group": "lower",
    "equip": "Mat optional",
    "muscles": "Glutes; hamstrings assist.",
    "purpose": "Practice hip extension from the floor.",
    "steps": [
      "Lie on your back with feet flat and knees bent.",
      "Press through your feet and lift the hips to a comfortable height.",
      "Lower slowly."
    ],
    "cue": "Keep ribs and pelvis controlled instead of arching your lower back.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/",
    "level": "beginner"
  },
  "bird": {
    "name": "Bird dog",
    "group": "core",
    "equip": "Mat optional",
    "muscles": "Abs, spinal stabilizers and glutes.",
    "purpose": "Build trunk control while opposite limbs move.",
    "steps": [
      "Start with hands under shoulders and knees under hips.",
      "Reach one arm and the opposite leg without rotating your hips.",
      "Return slowly and change sides."
    ],
    "cue": "Start with only your arm or leg if you can’t stay level.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/",
    "level": "beginner"
  },
  "calf": {
    "name": "Standing calf raise",
    "group": "lower",
    "equip": "Stable support",
    "muscles": "Calf muscles.",
    "purpose": "Train ankle push-off for walking and climbing stairs.",
    "steps": [
      "Stand tall with a hand on a stable support.",
      "Raise your heels while keeping the balls of your feet planted.",
      "Lower slowly to the floor."
    ],
    "cue": "Avoid bouncing or rolling to the outside of your feet.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/",
    "level": "beginner"
  },
  "row": {
    "name": "Supported dumbbell row",
    "group": "upper",
    "equip": "Dumbbell and sturdy bench",
    "muscles": "Lats, upper back and biceps.",
    "purpose": "Train pulling to complement pressing movements.",
    "steps": [
      "Support your free hand on a stable bench and hinge forward.",
      "Let the weight hang under your shoulder; pull your elbow toward your hip.",
      "Lower the weight without twisting your torso."
    ],
    "cue": "Keep your trunk still; don’t jerk the dumbbell.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/body-part/back/",
    "level": "intermediate"
  },
  "curl": {
    "name": "Dumbbell curl",
    "group": "upper",
    "equip": "Light dumbbell",
    "muscles": "Biceps and other elbow flexors.",
    "purpose": "Practice bending your elbow without using momentum.",
    "steps": [
      "Stand tall, arm at your side and palm facing forward.",
      "Bend your elbow without swinging the upper arm.",
      "Lower slowly."
    ],
    "cue": "Keep your wrist neutral and avoid leaning back.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/",
    "level": "intermediate"
  },
  "incline": {
    "name": "Countertop push-up",
    "group": "upper",
    "level": "beginner",
    "equip": "Fixed countertop",
    "muscles": "Chest, triceps and shoulders",
    "purpose": "Bridge the gap between a wall and the floor.",
    "steps": [
      "Place hands on a fixed countertop.",
      "Step back into a straight line.",
      "Bend elbows, then press away."
    ],
    "cue": "Do not use furniture that can slide.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "push": {
    "name": "Floor push-up",
    "group": "upper",
    "level": "intermediate",
    "equip": "No equipment",
    "muscles": "Chest, triceps and shoulders",
    "purpose": "Press against more body weight than an incline push-up.",
    "steps": [
      "Start with hands slightly wider than shoulders.",
      "Lower chest and hips together.",
      "Press back to a straight-arm plank."
    ],
    "cue": "Switch to a fixed incline if your hips sag.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "decline": {
    "name": "Feet-elevated push-up",
    "group": "upper",
    "level": "advanced",
    "equip": "Low fixed platform",
    "muscles": "Chest, shoulders and triceps",
    "purpose": "Increase the demand on the upper body after mastering floor reps.",
    "steps": [
      "Place feet on a low, stable platform.",
      "Brace from heels to shoulders.",
      "Lower under control, then press away."
    ],
    "cue": "Use a low platform first and keep your neck neutral.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "singleglute": {
    "name": "Single-leg glute bridge",
    "group": "lower",
    "level": "intermediate",
    "equip": "Mat optional",
    "muscles": "Glutes and hamstrings; trunk stabilization",
    "purpose": "Train hip extension one side at a time.",
    "steps": [
      "Start in a bridge setup and lift one foot.",
      "Drive through the planted foot to raise the hips.",
      "Lower and repeat on both sides."
    ],
    "cue": "Keep your pelvis level rather than chasing height.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "goblet": {
    "name": "Goblet squat",
    "group": "lower",
    "level": "intermediate",
    "equip": "One dumbbell",
    "muscles": "Quadriceps, glutes and trunk",
    "purpose": "Load the squat with a weight held close to the chest.",
    "steps": [
      "Hold the dumbbell against your chest.",
      "Sit down between your hips within a comfortable range.",
      "Stand through the whole foot."
    ],
    "cue": "Keep the weight close rather than reaching it forward.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "split": {
    "name": "Split squat",
    "group": "lower",
    "level": "intermediate",
    "equip": "No equipment; stable support optional",
    "muscles": "Quadriceps and glutes",
    "purpose": "Practice single-side strength with both feet supported.",
    "steps": [
      "Take a staggered stance and raise the back heel.",
      "Bend both knees to lower straight down.",
      "Push through the front foot to rise."
    ],
    "cue": "Use light hand support if balance limits the movement.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "rear": {
    "name": "Rear-foot elevated split squat",
    "group": "lower",
    "level": "advanced",
    "equip": "Low fixed platform",
    "muscles": "Quadriceps and glutes; balance",
    "purpose": "Progress the split squat by elevating the rear foot.",
    "steps": [
      "Rest the back foot on a low fixed platform.",
      "Bend the front knee and lower with control.",
      "Stand through the front foot and repeat on both sides."
    ],
    "cue": "Learn the regular split squat first.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  },
  "singlecalf": {
    "name": "Single-leg calf raise",
    "group": "lower",
    "level": "intermediate",
    "equip": "Stable wall",
    "muscles": "Gastrocnemius and soleus",
    "purpose": "Train one calf at a time with support for balance.",
    "steps": [
      "Stand on one foot beside a wall.",
      "Lift the heel without rolling the ankle.",
      "Lower slowly; repeat on the other side."
    ],
    "cue": "Use the wall for balance, not to push yourself up.",
    "source": "https://www.acefitness.org/resources/everyone/exercise-library/"
  }
};
