export type Trainer = {
  slug: string;
  name: string;
  role: string;
  specialization: string;
  years: number;
  certs: string[];
  image: string;
  bio: string;
  focus: string[];
};

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  body: string;
  image: string;
  outcomes: string[];
};

export type Plan = {
  id: "basic" | "standard" | "premium";
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  recommended?: boolean;
  features: string[];
  waMessage: string;
};

export type GymClass = {
  id: string;
  name: string;
  type: string;
  day: number;
  start: string;
  end: string;
  trainer: string;
  duration: string;
  level: string;
};

export type Review = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  result: string;
};

export type ResultPair = {
  id: string;
  name: string;
  span: string;
  metric: string;
  before: string;
  after: string;
};

export const specializations = [
  "All",
  "Strength",
  "Weight Loss",
  "Performance",
  "Group",
] as const;

export const trainers: Trainer[] = [
  {
    slug: "arjun-rao",
    name: "Arjun Rao",
    role: "Head Strength Coach",
    specialization: "Strength",
    years: 9,
    certs: ["CSCS", "ISSA"],
    image: "/images/trainers/arjun.jpg",
    bio: "Arjun builds engines, not mirrors. Nine years of strength programming for first-timers and competitive lifters — same floor, same standards.",
    focus: ["Powerlifting", "Hypertrophy", "Beginner strength"],
  },
  {
    slug: "meera-kapoor",
    name: "Meera Kapoor",
    role: "Transformation Lead",
    specialization: "Weight Loss",
    years: 7,
    certs: ["ACE", "PN1"],
    image: "/images/trainers/meera.jpg",
    bio: "Meera treats fat-loss like a craft: honest nutrition, repeatable training, and zero crash-diet theatre. She will not let you disappear for six weeks.",
    focus: ["Fat loss", "Conditioning", "Habit coaching"],
  },
  {
    slug: "vikram-singh",
    name: "Vikram Singh",
    role: "Performance Coach",
    specialization: "Performance",
    years: 11,
    certs: ["USAW", "CF-L2"],
    image: "/images/trainers/vikram.jpg",
    bio: "Former state-level lifter. Vikram coaches Olympic lifting, athletic power, and the kind of grit you cannot buy in a supplement shop.",
    focus: ["Olympic lifting", "Athleticism", "Work capacity"],
  },
  {
    slug: "sara-ali",
    name: "Sara Ali",
    role: "Movement & Group Lead",
    specialization: "Group",
    years: 6,
    certs: ["NASM", "RYT-200"],
    image: "/images/trainers/sara.jpg",
    bio: "Sara runs the rooms that make people stay. Mobility that actually transfers, group sessions that do not waste a minute, and form that protects you.",
    focus: ["Functional", "Mobility", "Group fitness"],
  },
];

export const services: Service[] = [
  {
    slug: "personal-training",
    title: "Personal Training",
    eyebrow: "01 — One-to-one",
    summary: "A coach in your corner. Every session programmed, filmed, and progressed.",
    body: "No recycled PDFs. You train with a FORGE coach who writes the week, watches the bar, and adjusts in real time. Ideal if you want speed, accountability, and a plan that survives busy months.",
    image: "/images/services/personal-training.jpg",
    outcomes: ["Custom periodization", "Form that holds under load", "Weekly check-ins"],
  },
  {
    slug: "weight-loss",
    title: "Weight Loss",
    eyebrow: "02 — Recomposition",
    summary: "Fat loss without starving the work. Training, protein, and a calendar you can keep.",
    body: "We do not sell 21-day shocks. We build a deficit you can live inside, pair it with strength so the weight that leaves is the weight you meant to lose, and keep you honest on the weeks that get loud.",
    image: "/images/services/weight-loss.jpg",
    outcomes: ["Sustainable deficit", "Muscle retained", "Measurable weekly targets"],
  },
  {
    slug: "strength",
    title: "Strength & Power",
    eyebrow: "03 — Iron",
    summary: "Squat, hinge, press, pull. The four patterns that change a body.",
    body: "Competition-grade racks, calibrated plates, and coaches who speak the language of progressive overload. Whether you are chasing a first plate or a meet, the floor is built for serious work.",
    image: "/images/services/strength.jpg",
    outcomes: ["Linear & block programming", "Meet prep available", "Technique clinics"],
  },
  {
    slug: "group-fitness",
    title: "Group Fitness",
    eyebrow: "04 — The room",
    summary: "Small rooms. Loud energy. Programming that is not a random whiteboard.",
    body: "HIIT, functional, hypertrophy, and mobility — capped class sizes so coaches can still see you. Show up, lock in, leave better than you arrived.",
    image: "/images/services/group-fitness.jpg",
    outcomes: ["Capped class sizes", "Coach-led, never playlist-led", "All levels scaled"],
  },
  {
    slug: "nutrition",
    title: "Nutrition Coaching",
    eyebrow: "05 — Fuel",
    summary: "Eat like an adult who trains. Not a monk. Not a cheat-day cartoon.",
    body: "Protein targets, meal structure, and the occasional festival that does not erase a month. Our coaches write nutrition that fits Mahoba kitchens, not California grocery lists.",
    image: "/images/services/nutrition.jpg",
    outcomes: ["Local-food meal maps", "Protein-first templates", "Weekly adjustments"],
  },
];

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    price: "₹1,999",
    cadence: "/ month",
    tagline: "The floor. The iron. The standard.",
    features: [
      "Full gym floor access",
      "Competition-grade equipment",
      "Locker & changing rooms",
      "Opening-week orientation",
      "Basic movement guidance",
    ],
    waMessage:
      "Hi FORGE — I want to enquire about the Basic membership.",
  },
  {
    id: "standard",
    name: "Standard",
    price: "₹3,499",
    cadence: "/ month",
    tagline: "The membership most members actually live on.",
    recommended: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Trainer guidance on the floor",
      "Monthly body composition",
      "Program templates",
      "Guest pass · 1 / month",
    ],
    waMessage:
      "Hi FORGE — I want to enquire about the Standard membership.",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹6,999",
    cadence: "/ month",
    tagline: "A private coach. A written plan. No guesswork.",
    features: [
      "Everything in Standard",
      "8 personal training sessions",
      "Custom workout programming",
      "Nutrition coaching",
      "Priority class booking",
      "Direct coach WhatsApp",
    ],
    waMessage:
      "Hi FORGE — I want to enquire about the Premium membership.",
  },
];

export const classTypes = [
  "All",
  "HIIT",
  "Strength",
  "Functional",
  "Hypertrophy",
  "Mobility",
] as const;

export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const gymClasses: GymClass[] = [
  { id: "m1", name: "Dawn Engine", type: "HIIT", day: 0, start: "06:00", end: "06:45", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "m2", name: "Iron Hour", type: "Strength", day: 0, start: "07:00", end: "08:00", trainer: "Arjun Rao", duration: "60 min", level: "Int" },
  { id: "m3", name: "Foundations", type: "Functional", day: 0, start: "18:00", end: "18:50", trainer: "Sara Ali", duration: "50 min", level: "Beginner" },
  { id: "m4", name: "Hypertrophy Lab", type: "Hypertrophy", day: 0, start: "19:00", end: "20:00", trainer: "Arjun Rao", duration: "60 min", level: "All" },
  { id: "t1", name: "Power Primer", type: "Strength", day: 1, start: "06:00", end: "07:00", trainer: "Vikram Singh", duration: "60 min", level: "Int" },
  { id: "t2", name: "Conditioning", type: "HIIT", day: 1, start: "07:15", end: "08:00", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "t3", name: "Mobility Reset", type: "Mobility", day: 1, start: "17:30", end: "18:15", trainer: "Sara Ali", duration: "45 min", level: "All" },
  { id: "t4", name: "Barbell Club", type: "Strength", day: 1, start: "19:00", end: "20:15", trainer: "Vikram Singh", duration: "75 min", level: "Adv" },
  { id: "w1", name: "Engine Room", type: "HIIT", day: 2, start: "06:00", end: "06:45", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "w2", name: "Push / Pull", type: "Hypertrophy", day: 2, start: "07:00", end: "08:00", trainer: "Arjun Rao", duration: "60 min", level: "All" },
  { id: "w3", name: "Functional Force", type: "Functional", day: 2, start: "18:00", end: "18:50", trainer: "Sara Ali", duration: "50 min", level: "All" },
  { id: "w4", name: "Night Strength", type: "Strength", day: 2, start: "19:15", end: "20:15", trainer: "Vikram Singh", duration: "60 min", level: "Int" },
  { id: "th1", name: "Olympic Lifts", type: "Strength", day: 3, start: "06:00", end: "07:00", trainer: "Vikram Singh", duration: "60 min", level: "Int" },
  { id: "th2", name: "MetCon", type: "HIIT", day: 3, start: "07:15", end: "08:00", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "th3", name: "Spine & Hips", type: "Mobility", day: 3, start: "17:30", end: "18:15", trainer: "Sara Ali", duration: "45 min", level: "All" },
  { id: "th4", name: "Hypertrophy Lab", type: "Hypertrophy", day: 3, start: "19:00", end: "20:00", trainer: "Arjun Rao", duration: "60 min", level: "All" },
  { id: "f1", name: "Friday Engine", type: "HIIT", day: 4, start: "06:00", end: "06:45", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "f2", name: "Full Body Iron", type: "Strength", day: 4, start: "07:00", end: "08:00", trainer: "Arjun Rao", duration: "60 min", level: "All" },
  { id: "f3", name: "Athletic Mix", type: "Functional", day: 4, start: "18:00", end: "18:50", trainer: "Vikram Singh", duration: "50 min", level: "All" },
  { id: "f4", name: "Close-Out", type: "Mobility", day: 4, start: "19:15", end: "20:00", trainer: "Sara Ali", duration: "45 min", level: "All" },
  { id: "s1", name: "Saturday Strength", type: "Strength", day: 5, start: "07:00", end: "08:15", trainer: "Vikram Singh", duration: "75 min", level: "Int" },
  { id: "s2", name: "Community HIIT", type: "HIIT", day: 5, start: "08:30", end: "09:15", trainer: "Meera Kapoor", duration: "45 min", level: "All" },
  { id: "s3", name: "Open Practice", type: "Functional", day: 5, start: "10:00", end: "11:00", trainer: "Sara Ali", duration: "60 min", level: "All" },
];

export const reviews: Review[] = [
  {
    name: "Rohit Sharma",
    role: "Standard member · 14 months",
    quote:
      "I walked in after two abandoned gym memberships. Arjun gave me a plan that survived wedding season. Down 11 kilos, squat doubled. No drama.",
    rating: 5,
    result: "−11 kg",
  },
  {
    name: "Ananya Mishra",
    role: "Premium member · 8 months",
    quote:
      "Meera does not do cheerleading. She does numbers. I stopped bargaining with myself at 9pm and started sleeping like it mattered.",
    rating: 5,
    result: "−8% body fat",
  },
  {
    name: "Kabir Ansari",
    role: "Basic → Standard · 2 years",
    quote:
      "The floor is serious without being unfriendly. First gym in Mahoba that feels like it was designed, not just filled with machines.",
    rating: 5,
    result: "Deadlift 180 kg",
  },
  {
    name: "Pooja Tiwari",
    role: "Group classes · 11 months",
    quote:
      "Sara's 6pm room is the reason I did not quit in month two. Small class, real coaching, I am stronger than I was at twenty.",
    rating: 5,
    result: "First pull-up",
  },
  {
    name: "Dev Khare",
    role: "Performance · 6 months",
    quote:
      "Came for fat loss, stayed for the barbell. Vikram's Olympic sessions are the most focused 60 minutes of my week.",
    rating: 5,
    result: "+14 kg lean",
  },
  {
    name: "Nisha Verma",
    role: "Nutrition + PT · 5 months",
    quote:
      "They write meals I can cook in a Mahoba kitchen. That sounds small until you have been handed another chicken-and-broccoli PDF.",
    rating: 5,
    result: "Consistent 16 weeks",
  },
];

export const results: ResultPair[] = [
  {
    id: "r1",
    name: "Rohit · 32",
    span: "22 weeks",
    metric: "−11 kg · squat 60 → 120",
    before: "/images/results/before-01.jpg",
    after: "/images/results/after-01.jpg",
  },
  {
    id: "r2",
    name: "Ananya · 29",
    span: "18 weeks",
    metric: "−8% BF · first unassisted pull-up",
    before: "/images/results/before-02.jpg",
    after: "/images/results/after-02.jpg",
  },
  {
    id: "r3",
    name: "Dev · 36",
    span: "26 weeks",
    metric: "+14 kg lean · 180 kg deadlift",
    before: "/images/results/before-03.jpg",
    after: "/images/results/after-03.jpg",
  },
];

export const gallery = [
  { src: "/images/gallery/gym-01.jpg", alt: "FORGE main floor at dusk", cat: "Gym" },
  { src: "/images/gallery/gym-02.jpg", alt: "Squat racks and calibrated plates", cat: "Gym" },
  { src: "/images/gallery/gym-03.jpg", alt: "Free-weight alley under orange light", cat: "Gym" },
  { src: "/images/gallery/training-01.jpg", alt: "Coach spotting a heavy press", cat: "Training" },
  { src: "/images/gallery/training-02.jpg", alt: "Group session in the engine room", cat: "Training" },
  { src: "/images/gallery/training-03.jpg", alt: "Olympic lift from the blocks", cat: "Training" },
  { src: "/images/gallery/event-01.jpg", alt: "Members after a Saturday strength session", cat: "Events" },
  { src: "/images/gallery/event-02.jpg", alt: "In-house mock meet", cat: "Events" },
  { src: "/images/hero-poster.jpg", alt: "Barbell waiting on the platform", cat: "Gym" },
  { src: "/images/about-floor.jpg", alt: "Kettlebell row and heavy bags", cat: "Gym" },
  { src: "/images/services/strength.jpg", alt: "Deadlift off the rubber", cat: "Training" },
  { src: "/images/services/personal-training.jpg", alt: "One-to-one on the bench", cat: "Training" },
];

export const values = [
  {
    title: "Expert Coaches",
    body: "Certified, still lifting, still learning. You will never be handed to a trainee with a clipboard and a smile.",
    icon: "users",
  },
  {
    title: "Modern Iron",
    body: "Competition racks, calibrated plates, ski-erg, and turf. The floor is built for work, not for selfies — though the lighting is unfairly good.",
    icon: "dumbbell",
  },
  {
    title: "Personal Guidance",
    body: "Your plan is written for your week, your knees, and your kitchen. We adjust it when life gets loud.",
    icon: "target",
  },
  {
    title: "Proven Results",
    body: "We publish the transformations we are willing to put our name on. If we cannot measure it, we do not claim it.",
    icon: "trophy",
  },
];

export const fitnessGoals = [
  "Build strength",
  "Lose fat",
  "Body recomposition",
  "Athletic performance",
  "General fitness",
  "Rehab & return to training",
] as const;

export const trainerSpecs = [
  "Strength & powerlifting",
  "Olympic lifting",
  "Fat loss / conditioning",
  "Hypertrophy",
  "Group fitness",
  "Mobility & rehab",
  "Nutrition coaching",
  "Youth / athletic development",
] as const;
