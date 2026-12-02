
const clamp = (value, min = 0, max = 100) =>
  Math.min(max, Math.max(min, value));

const toArray = (value) => {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === "") return [];
  return [value];
};

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");

const activityAliases = {
  trekking: "trekking / hiking",
  hiking: "trekking / hiking",
  "trekking/hiking": "trekking / hiking",
  wildlife: "wildlife / safari",
  safari: "wildlife / safari",
  "wildlife safari": "wildlife / safari",
  "historical exploration": "historical places",
  history: "historical places",
  "food tourism": "food exploration",
  "road trip": "road trips"
};

const environmentAliases = {
  lake: "lakes and rivers",
  lakes: "lakes and rivers",
  rivers: "lakes and rivers",
  "lake and river": "lakes and rivers",
  "lakes/rivers": "lakes and rivers",
  "lakes & rivers": "lakes and rivers",
  countryside: "villages",
  village: "villages",
  desert: "deserts",
  forest: "forests",
  mountain: "mountains",
  beach: "beaches",
  city: "cities"
};

const normalizeChoices = (choices, aliases = {}) =>
  [...new Set(
    toArray(choices)
      .map(normalize)
      .filter(Boolean)
      .map((value) => aliases[value] || value)
  )];

const monthNames = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december"
];

const monthAliases = {
  jan: "january",
  feb: "february",
  mar: "march",
  apr: "april",
  jun: "june",
  jul: "july",
  aug: "august",
  sep: "september",
  sept: "september",
  oct: "october",
  nov: "november",
  dec: "december"
};

const normalizeMonths = (months) =>
  [...new Set(
    toArray(months)
      .map((month) => {
        const value = normalize(month);

        if (/^\d{1,2}$/.test(value)) {
          const index = Number(value) - 1;
          return monthNames[index] || "";
        }

        return monthAliases[value] || value;
      })
      .filter((month) => monthNames.includes(month))
  )];

const calculateActivityFit = (preferences, destination) => {
  const selected = normalizeChoices(
    preferences.activities ?? preferences.experience,
    activityAliases
  );

  if (selected.length === 0) return 75;

  const available = normalizeChoices(destination.activities);

  // Missing activity data is unknown, not proof that the destination has no activities.
  // Use a neutral score only for destinations explicitly marked as unverified.
  if (available.length === 0) {
    return destination.profileVerified === false ? 40 : 0;
  }

  const matched = selected.filter((activity) =>
    available.includes(activity)
  );

  return clamp((matched.length / selected.length) * 100);
};

const calculateEnvironmentFit = (preferences, destination) => {
  const selected = normalizeChoices(
    preferences.environments ?? preferences.environment,
    environmentAliases
  );

  if (selected.length === 0) return 75;

  const available = normalizeChoices(
    destination.environments,
    environmentAliases
  );

  if (available.length === 0) return 0;

  const matched = selected.filter((environment) =>
    available.includes(environment)
  );

  return clamp((matched.length / selected.length) * 100);
};

const calculateBudgetFit = (budget, destinationBudget) => {
  const availableBudget = Number(budget);
  const estimatedCost = Number(destinationBudget);

  if (
    !Number.isFinite(availableBudget) ||
    availableBudget <= 0 ||
    !Number.isFinite(estimatedCost) ||
    estimatedCost <= 0
  ) {
    return 50;
  }

  if (estimatedCost > availableBudget) return 0;

  const ratio = availableBudget / estimatedCost;

  if (ratio >= 1.5) return 100;
  if (ratio >= 1.25) return 95;
  if (ratio >= 1.1) return 90;

  return 80;
};

const calculateDurationFit = (days, destinationDays) => {
  const selectedDays = Number(days);
  const suggestedDays = Number(destinationDays);

  if (
    !Number.isFinite(selectedDays) ||
    selectedDays <= 0 ||
    !Number.isFinite(suggestedDays) ||
    suggestedDays <= 0
  ) {
    return 50;
  }

  const difference = Math.abs(selectedDays - suggestedDays);

  if (difference === 0) return 100;
  if (difference === 1) return 90;
  if (difference === 2) return 75;
  if (difference === 3) return 55;
  if (difference <= 5) return 35;

  return 15;
};

const calculateWeatherFit = (weather, destinationWeather) => {
  const selected = normalize(weather);
  const available = normalize(destinationWeather);

  if (!selected || selected === "no preference") return 75;
  if (!available) return 50;
  if (selected === available) return 100;

  const compatibility = {
    cold: {
      pleasant: 45,
      warm: 15
    },
    pleasant: {
      cold: 80,
      warm: 65
    },
    warm: {
      pleasant: 75,
      cold: 20
    },
    mild: {
      pleasant: 90,
      warm: 65,
      cold: 55
    },
    tropical: {
      warm: 90,
      pleasant: 65,
      cold: 20
    }
  };

  return compatibility[selected]?.[available] ?? 35;
};

// --------------------------------------------
// SEASONAL SUITABILITY
// --------------------------------------------

const getMonthCategory = (month, seasonality) => {
  const bestMonths = normalizeMonths(seasonality?.bestMonths);
  const acceptableMonths = normalizeMonths(
    seasonality?.acceptableMonths
  );
  const unsuitableMonths = normalizeMonths(
    seasonality?.unsuitableMonths
  );

  if (bestMonths.includes(month)) return "best";
  if (unsuitableMonths.includes(month)) return "unsuitable";
  if (acceptableMonths.includes(month)) return "acceptable";

  return "unknown";
};

const calculateMonthFit = (preferences, destination) => {
  const selectedMonths = normalizeMonths(
    preferences.months ?? preferences.travelMonths ?? preferences.month
  );

  if (selectedMonths.length === 0) {
    return {
      score: 75,
      hardExcluded: false,
      reason: "No travel month selected."
    };
  }

  const seasonality = destination.seasonality;

  if (!seasonality) {
    return {
      score: 55,
      hardExcluded: false,
      reason: "Seasonal information is unavailable."
    };
  }

  const categories = selectedMonths.map((month) =>
    getMonthCategory(month, seasonality)
  );

  const monthScores = categories.map((category) => {
    if (category === "best") return 100;
    if (category === "acceptable") return 75;
    if (category === "unsuitable") return 0;
    return 55;
  });

  const averageScore =
    monthScores.reduce((total, score) => total + score, 0) /
    monthScores.length;

  const allMonthsUnsuitable = categories.every(
    (category) => category === "unsuitable"
  );

  const hardExcluded =
    seasonality.hardExclude === true &&
    seasonality.confidence === "destination-specific" &&
    allMonthsUnsuitable;

  const allMonthsSuitable = categories.every(
    (category) => category === "best" || category === "acceptable"
  );

  return {
    score: clamp(averageScore),
    hardExcluded,
    reason: hardExcluded
      ? `Selected travel month(s) are unsuitable for ${destination.name}.`
      : allMonthsSuitable
        ? null
        : seasonality.notes ||
          `Seasonal conditions for ${destination.name} need to be checked before booking.`
  };
};

// --------------------------------------------
// ACTIVITY SEASONAL AVAILABILITY
// --------------------------------------------

const calculateActivitySeasonFit = (preferences, destination) => {
  const selectedActivities = normalizeChoices(
    preferences.activities ?? preferences.experience,
    activityAliases
  );

  const selectedMonths = normalizeMonths(
    preferences.months ?? preferences.travelMonths ?? preferences.month
  );

  if (!selectedActivities.length || !selectedMonths.length) {
    return {
      score: 75,
      unavailableActivities: []
    };
  }

  const activityMonths = destination.seasonality?.activityMonths;

  if (!activityMonths || typeof activityMonths !== "object") {
    return {
      score: 55,
      unavailableActivities: []
    };
  }

  let checked = 0;
  let totalScore = 0;
  const unavailableActivities = [];

  selectedActivities.forEach((activity) => {
    const matchingKey = Object.keys(activityMonths).find(
      (key) =>
        (activityAliases[normalize(key)] || normalize(key)) === activity
    );

    if (!matchingKey) return;

    const availableMonths = normalizeMonths(
      activityMonths[matchingKey]
    );

    if (!availableMonths.length) return;

    checked++;

    const matchingSelectedMonths = selectedMonths.filter((month) =>
      availableMonths.includes(month)
    );

    const activityScore =
      (matchingSelectedMonths.length / selectedMonths.length) * 100;

    totalScore += activityScore;

    if (activityScore === 0) {
      unavailableActivities.push(activity);
    }
  });

  if (checked === 0) {
    return {
      score: 55,
      unavailableActivities: []
    };
  }

  return {
    score: clamp(totalScore / checked),
    unavailableActivities
  };
};

// --------------------------------------------
// GROUP SUITABILITY
// --------------------------------------------

const getGroupCategory = (preferences) => {
  const rawGroup =
    preferences.groupSize ??
    preferences.travelers ??
    preferences.travellers ??
    preferences.groupType;

  const normalized = normalize(rawGroup);

  if (
    ["solo", "1", "1 person", "single"].includes(normalized)
  ) {
    return "solo";
  }

  if (
    ["couple", "2", "2 persons", "2 people"].includes(normalized)
  ) {
    return "couple";
  }

  if (
    ["small group", "smallgroup", "3-4", "3–4", "3 to 4"].includes(normalized)
  ) {
    return "smallGroup";
  }

  if (
    ["large group", "largegroup", "5-10", "5–10", "5 to 10"].includes(normalized)
  ) {
    return "largeGroup";
  }

  const count = Number(rawGroup);

  if (Number.isFinite(count)) {
    if (count === 1) return "solo";
    if (count === 2) return "couple";
    if (count >= 3 && count <= 4) return "smallGroup";
    if (count >= 5 && count <= 10) return "largeGroup";
  }

  return null;
};

const calculateGroupFit = (preferences, destination) => {
  const groupCategory = getGroupCategory(preferences);

  if (!groupCategory) return 75;

  const suitability = destination.groupSuitability;

  if (!suitability || typeof suitability !== "object") {
    return 55;
  }

  const value = suitability[groupCategory];

  if (typeof value === "number" && Number.isFinite(value)) {
    return clamp(value);
  }

  const normalized = normalize(value);

  const scores = {
    excellent: 100,
    good: 90,
    suitable: 85,
    moderate: 65,
    limited: 40,
    poor: 20,
    unsuitable: 0,
    unknown: 55
  };

  return scores[normalized] ?? 55;
};

// --------------------------------------------
// FUZZY INFERENCE
// --------------------------------------------

const fuzzySets = {
  low: [0, 0, 45],
  medium: [20, 50, 80],
  high: [55, 100, 100]
};

const triangle = (x, [a, b, c]) => {
  if (x < a || x > c) return 0;
  if (x === b) return 1;

  if (x < b) {
    return b === a ? 1 : (x - a) / (b - a);
  }

  return c === b ? 1 : (c - x) / (c - b);
};

const membership = (value, set) =>
  triangle(clamp(value), fuzzySets[set]);

const defuzzify = (inputs) => {
  const weightedScore =
    inputs.activities * 0.32 +
    inputs.environment * 0.18 +
    inputs.budget * 0.13 +
    inputs.duration * 0.10 +
    inputs.weather * 0.07 +
    inputs.month * 0.12 +
    inputs.activitySeason * 0.05 +
    inputs.group * 0.03;

  const memberships = {
    low: membership(weightedScore, "low"),
    medium: membership(weightedScore, "medium"),
    high: membership(weightedScore, "high")
  };

  let numerator = 0;
  let denominator = 0;

  for (let score = 0; score <= 100; score += 1) {
    const lowOutput = Math.min(
      memberships.low,
      membership(score, "low")
    );

    const mediumOutput = Math.min(
      memberships.medium,
      membership(score, "medium")
    );

    const highOutput = Math.min(
      memberships.high,
      membership(score, "high")
    );

    const aggregated = Math.max(
      lowOutput,
      mediumOutput,
      highOutput
    );

    numerator += score * aggregated;
    denominator += aggregated;
  }

  if (denominator === 0) return clamp(weightedScore);

  return clamp(numerator / denominator);
};

// --------------------------------------------
// MAIN SUITABILITY CALCULATION
// --------------------------------------------

export const calculateSuitability = (preferences, destination) => {
  const activities = calculateActivityFit(preferences, destination);
  const environment = calculateEnvironmentFit(preferences, destination);

  const budget = calculateBudgetFit(
    preferences.budget,
    destination.budget
  );

  const duration = calculateDurationFit(
    preferences.days,
    destination.days
  );

  const weather = calculateWeatherFit(
    preferences.weather,
    destination.weather
  );

  const monthResult = calculateMonthFit(preferences, destination);

  const activitySeasonResult = calculateActivitySeasonFit(
    preferences,
    destination
  );

  const group = calculateGroupFit(preferences, destination);

  const score = defuzzify({
    activities,
    environment,
    budget,
    duration,
    weather,
    month: monthResult.score,
    activitySeason: activitySeasonResult.score,
    group
  });

  const userBudget = Number(preferences.budget);
  const estimatedCost = Number(destination.budget);

  const budgetExceeded =
    Number.isFinite(userBudget) &&
    Number.isFinite(estimatedCost) &&
    estimatedCost > userBudget;

  // Current destination budget estimates do not include
  // origin-based transport calculations.
  const budgetDifference = budgetExceeded
    ? estimatedCost - userBudget
    : 0;

  // Only exclude on activity fit when the destination has a verified activity profile.
  // An unverified profile must not be treated as an empty activity list.
  const activityEligible =
    destination.profileVerified === false || activities >= 40;

  const eligible =
    activityEligible &&
    environment > 0 &&
    !monthResult.hardExcluded;

  return {
    score: Number(score.toFixed(1)),
    eligible,
    budgetExceeded,
    budgetDifference,

    seasonalWarning: monthResult.reason,
    unavailableActivities: activitySeasonResult.unavailableActivities,

    breakdown: {
      activities: Number(activities.toFixed(1)),
      environment: Number(environment.toFixed(1)),
      budget: Number(budget.toFixed(1)),
      duration: Number(duration.toFixed(1)),
      weather: Number(weather.toFixed(1)),
      month: Number(monthResult.score.toFixed(1)),
      activitySeason: Number(activitySeasonResult.score.toFixed(1)),
      group: Number(group.toFixed(1))
    }
  };
};

// --------------------------------------------
// DESTINATION RECOMMENDATIONS
// --------------------------------------------

export const recommendDestinations = (preferences, destinations) => {
  const results = destinations
    .map((destination) => {
      const result = calculateSuitability(preferences, destination);

      return {
        ...destination,
        score: result.score,
        eligible: result.eligible,
        budgetExceeded: result.budgetExceeded,
        budgetDifference: result.budgetDifference,
        seasonalWarning: result.seasonalWarning,
        unavailableActivities: result.unavailableActivities,
        breakdown: result.breakdown
      };
    })
    .filter((destination) => destination.eligible);

  return results.sort((a, b) => {
    if (a.budgetExceeded !== b.budgetExceeded) {
      return a.budgetExceeded ? 1 : -1;
    }

    return b.score - a.score;
  });
};
