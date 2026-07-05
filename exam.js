const EXAMS = {
  NDA: {
    full: "National Defence Academy",
    conductor: "UPSC",
    freq: "Twice/year",
    ageMin: 16.5,
    ageMax: 19.5,
    gender: "All genders",
    edu: "10+2 passed or appearing. PCM mandatory for Navy & Air Force wings.",
    marital: "Must be unmarried",
    physical: "Strict medical — height, weight, vision (6/6 for flying)",
    notification: "Jan & Jun",
    tags: ["Army", "Navy", "Air Force"],
    branches: {
      "Army Wing": { min: 16.5, max: 19.5 },
      "Naval Wing": { min: 16.5, max: 19.5 },
      "Air Force Wing": { min: 16.5, max: 19.5 }
    }
  },
  AFCAT: {
    full: "Air Force Common Admission Test",
    conductor: "Indian Air Force",
    freq: "Twice/year",
    ageMin: 20,
    ageMax: 26,
    gender: "All genders",
    edu: "Graduation with 60% in relevant stream.",
    marital: "Flying branch: Unmarried at joining.",
    physical: "IAF medical — strict vision for Flying branch (6/6)",
    notification: "Dec & Jun",
    tags: ["Flying", "Ground Duty Tech", "Ground Duty Non-Tech"],
    branches: {
      "Flying Branch": { min: 20, max: 25 },
      "Ground Duty (Tech)": { min: 20, max: 26 },
      "Ground Duty (Non-Tech)": { min: 20, max: 26 }
    }
  },
  CDS: {
    full: "Combined Defence Services",
    conductor: "UPSC",
    freq: "Twice/year",
    ageMin: 19,
    ageMax: 25,
    gender: "IMA/INA/AFA: Men only. OTA: All genders",
    edu: "Graduation in relevant discipline.",
    marital: "IMA/INA/AFA: Unmarried at joining. OTA: Married allowed.",
    physical: "Service-specific medical standards",
    notification: "Sep & May",
    tags: ["IMA", "INA", "AFA", "OTA"],
    branches: {
      "IMA (Army)": { min: 19, max: 24, g: "male" },
      "INA (Navy)": { min: 19, max: 24, g: "male" },
      "AFA (Air Force)": { min: 19, max: 24, g: "male" },
      "OTA (SSC)": { min: 19, max: 25 }
    }
  },
  TES: {
    full: "Technical Entry Scheme",
    conductor: "Indian Army",
    freq: "Twice/year",
    ageMin: 16.5,
    ageMax: 19.5,
    gender: "Men only",
    edu: "10+2 with Physics, Chemistry, Maths (PCM) — min 70% aggregate.",
    marital: "Must be unmarried",
    physical: "Army medical standards",
    notification: "Jan & Jul",
    tags: ["Army", "Engineering", "10+2 Entry"],
    branches: {
      "TES Entry": { min: 16.5, max: 19.5, g: "male" }
    }
  },
  TGC: {
    full: "Technical Graduate Course",
    conductor: "Indian Army",
    freq: "Twice/year",
    ageMin: 20,
    ageMax: 27,
    gender: "Men only",
    edu: "BE/B.Tech in notified engineering streams with min 60%.",
    marital: "Unmarried at time of joining",
    physical: "Army medical standards",
    notification: "Jul & Jan",
    tags: ["Army", "Engineering", "Technical"],
    branches: {
      "TGC Entry": { min: 20, max: 27, g: "male" }
    }
  },
  SSC_TECH: {
    full: "Short Service Commission (Technical)",
    conductor: "Indian Army",
    freq: "Twice/year",
    ageMin: 20,
    ageMax: 27,
    gender: "Men and Women",
    edu: "BE/B.Tech in notified engineering branches.",
    marital: "Both married and unmarried eligible",
    physical: "Army medical standards",
    notification: "Jan & Jul",
    tags: ["Army", "Short Service", "Engineering"],
    branches: {
      "SSC Tech (Men)": { min: 20, max: 27, g: "male" },
      "SSC Tech (Women)": { min: 20, max: 27, g: "female" }
    }
  }
};