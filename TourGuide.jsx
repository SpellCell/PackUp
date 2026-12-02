
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Compass,
    MapPin,
    Sparkles,
    X,
    Check,
    Wallet
} from "lucide-react";

import { destinations } from "../data/destinations";
import { recommendDestinations } from "../engine/fuzzyEngine";
import "./TourGuide.css";

const initialPreferences = {
    budget: 10000,
    days: 4,
    startingCity: "",
    travelers: 2,
    months: [],
    groupSize: "couple",
    activities: ["sightseeing", "trekking / hiking"],
    environments: ["mountains"],
    weather: "pleasant"
};

const monthOptions = [
    ["january", "January"],
    ["february", "February"],
    ["march", "March"],
    ["april", "April"],
    ["may", "May"],
    ["june", "June"],
    ["july", "July"],
    ["august", "August"],
    ["september", "September"],
    ["october", "October"],
    ["november", "November"],
    ["december", "December"]
];

const cityOptions = [
    "Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Bhopal",
    "Bhubaneswar", "Chandigarh", "Chennai", "Coimbatore",
    "Dehradun", "Delhi", "Gandhinagar", "Guwahati", "Gwalior",
    "Hyderabad", "Indore", "Jaipur", "Jaisalmer", "Jammu",
    "Jodhpur", "Kanpur", "Kochi", "Kolkata", "Lucknow",
    "Madurai", "Mangaluru", "Mathura", "Mumbai", "Mysuru",
    "Nagpur", "Nashik", "Patna", "Prayagraj", "Pune",
    "Raipur", "Ranchi", "Rishikesh", "Shimla", "Siliguri",
    "Srinagar", "Surat", "Thiruvananthapuram", "Udaipur",
    "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam"
];

const getGroupSize = (count) => {
    if (count === 1) return "solo";
    if (count === 2) return "couple";
    if (count <= 4) return "smallGroup";
    return "largeGroup";
};

const activityOptions = [
    ["sightseeing", "Sightseeing"],
    ["trekking / hiking", "Trekking / Hiking"],
    ["camping", "Camping"],
    ["adventure sports", "Adventure sports"],
    ["water sports", "Water sports"],
    ["wildlife / safari", "Wildlife / Safari"],
    ["photography", "Photography"],
    ["food exploration", "Food exploration"],
    ["historical places", "Historical places"],
    ["nightlife", "Nightlife"],
    ["relaxation", "Relaxation"],
    ["road trips", "Road trips"]
];

const environmentOptions = [
    ["mountains", "Mountains & Valleys"],
    ["beaches", "Beaches & Coastlines"],
    ["forests", "Forests & Nature"],
    ["cities", "Cities & Urban"],
    ["lakes and rivers", "Lakes & Rivers"],
    ["deserts", "Deserts"],
    ["villages", "Villages & Countryside"]
];

const weatherOptions = [
    ["cold", "Cold / Snowy"],
    ["pleasant", "Cool & Pleasant"],
    ["mild", "Mild"],
    ["warm", "Warm"],
    ["tropical", "Tropical / Humid"],
    ["no preference", "No preference"]
];

const budgetOptions = [
    { value: 4000, label: "₹3,000–₹5,000", description: "Very budget" },
    { value: 7500, label: "₹5,000–₹10,000", description: "Budget" },
    { value: 12500, label: "₹10,000–₹15,000", description: "Moderate" },
    { value: 20000, label: "₹15,000–₹25,000", description: "Comfortable" },
    { value: 32500, label: "₹25,000–₹40,000", description: "Premium" },
    { value: 50000, label: "₹40,000+", description: "Flexible" }
];

const durationOptions = [
    { value: 2, label: "1–2 days", description: "Quick getaway" },
    { value: 4, label: "3–4 days", description: "Short trip" },
    { value: 6, label: "5–7 days", description: "Week-long trip" },
    { value: 9, label: "8–10 days", description: "Extended trip" },
    { value: 14, label: "More than 10 days", description: "Long journey" }
];

const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

const formatGroupSize = (groupSize) => {
    const labels = {
        solo: "Solo",
        couple: "Couple",
        smallGroup: "3–4 travellers",
        largeGroup: "5–10 travellers"
    };

    return labels[groupSize] || "Not specified";
};

const formatMonths = (months) =>
    months
        .map((month) =>
            month.charAt(0).toUpperCase() + month.slice(1)
        )
        .join(", ");

function MultiChoice({
    label,
    description,
    options,
    selected,
    onChange
}) {
    const toggle = (value) => {
        onChange(
            selected.includes(value)
                ? selected.filter((item) => item !== value)
                : [...selected, value]
        );
    };

    return (
        <fieldset className="tg-field">
            <legend>{label}</legend>

            {description && (
                <p className="tg-field-description">{description}</p>
            )}

            <div className="tg-choices">
                {options.map(([value, title]) => {
                    const active = selected.includes(value);

                    return (
                        <button
                            type="button"
                            key={value}
                            className={active ? "selected" : ""}
                            aria-pressed={active}
                            onClick={() => toggle(value)}
                        >
                            <span>{title}</span>
                            {active && <Check size={15} />}
                        </button>
                    );
                })}
            </div>

            <small>{selected.length} selected</small>
        </fieldset>
    );
}

function SingleChoice({
    label,
    description,
    options,
    value,
    onChange
}) {
    return (
        <fieldset className="tg-field">
            <legend>{label}</legend>

            {description && (
                <p className="tg-field-description">{description}</p>
            )}

            <div className="tg-choices">
                {options.map(([key, title]) => (
                    <button
                        type="button"
                        key={key}
                        className={value === key ? "selected" : ""}
                        aria-pressed={value === key}
                        onClick={() => onChange(key)}
                    >
                        <span>{title}</span>
                        {value === key && <Check size={15} />}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}

function DestinationCard({ place, index, travelers }) {
    return (
        <motion.article
            className="tg-result-card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
        >
            <div className="tg-result-top">
                <span className="tg-place-type">
                    {place.type}
                </span>

                <strong>{place.score.toFixed(1)}% match</strong>
            </div>

            <h3>
                {place.name}, {place.state}
            </h3>

            <p>{place.description}</p>

            <div className="tg-highlights">
                {place.highlights.map((item) => (
                    <span key={item}>{item}</span>
                ))}
            </div>

            <div className="tg-result-meta">
                <span>
                    <MapPin size={14} />
                    {place.days} days suggested
                </span>

                <span>
                    Est. {formatCurrency(place.budget)}/person
                </span>

                <span>
                    Est. {formatCurrency(place.budget * travelers)} total for {travelers} {travelers === 1 ? "traveller" : "travellers"}
                </span>
            </div>

            {place.budgetExceeded && (
                <div className="tg-note">
                    <Wallet size={16} />

                    <span>
                        This destination exceeds your budget by{" "}
                        <strong>
                            {formatCurrency(place.budgetDifference)}
                        </strong>
                        {" "}per person. You may need a higher budget.
                    </span>
                </div>
            )}

            {place.seasonalWarning && (
                <div className="tg-note">
                    <Sparkles size={16} />
                    <span>{place.seasonalWarning}</span>
                </div>
            )}

            {place.unavailableActivities?.length > 0 && (
                <div className="tg-note">
                    <span>
                        Some selected activities may not be available:
                        {" "}
                        <strong>
                            {place.unavailableActivities.join(", ")}
                        </strong>
                    </span>
                </div>
            )}

            {!place.profileVerified && (
                <div className="tg-note">
                    <Sparkles size={16} />
                    <span>
                        Activity information for this destination has not been verified.
                        Its activity score is neutral, not a confirmed match.
                    </span>
                </div>
            )}

            <div className="tg-match-breakdown">
                <small>Preference match</small>

                <div>
                    <span>Activities</span>
                    <strong>{place.breakdown.activities}%</strong>
                </div>

                <div>
                    <span>Environment</span>
                    <strong>{place.breakdown.environment}%</strong>
                </div>

                <div>
                    <span>Budget</span>
                    <strong>{place.breakdown.budget}%</strong>
                </div>

                <div>
                    <span>Duration</span>
                    <strong>{place.breakdown.duration}%</strong>
                </div>

                <div>
                    <span>Weather</span>
                    <strong>{place.breakdown.weather}%</strong>
                </div>

                <div>
                    <span>Travel season</span>
                    <strong>{place.breakdown.month}%</strong>
                </div>

                <div>
                    <span>Activity season</span>
                    <strong>{place.breakdown.activitySeason}%</strong>
                </div>

                <div>
                    <span>Group suitability*</span>
                    <strong>{place.breakdown.group}%</strong>
                </div>
            </div>

            <small>Suggested duration: {place.days} days · Broad category season (not destination-specific): {place.season}</small>
        </motion.article>
    );
}

export default function TourGuide() {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [preferences, setPreferences] = useState(initialPreferences);
    const [showResults, setShowResults] = useState(false);

    const totalSteps = 4;

    const results = useMemo(
        () => recommendDestinations(preferences, destinations),
        [preferences]
    );

    const affordableResults = useMemo(
        () => results.filter((place) => !place.budgetExceeded),
        [results]
    );

    const higherBudgetResults = useMemo(
        () => results.filter((place) => place.budgetExceeded),
        [results]
    );

    const update = (key, value) => {
        setPreferences((current) => ({
            ...current,
            [key]: value
        }));
    };

    const close = () => {
        setOpen(false);
        setStep(0);
        setShowResults(false);
    };

    const canContinue = (() => {
        if (step === 0) {
            const validCity = cityOptions.some(
                (city) => city.toLowerCase() === preferences.startingCity.trim().toLowerCase()
            );
            const travelerCount = Number(preferences.travelers);

            return validCity &&
                Number.isInteger(travelerCount) &&
                travelerCount >= 1 &&
                travelerCount <= 10;
        }

        if (step === 1) {
            return preferences.months.length > 0;
        }

        if (step === 2) {
            return preferences.activities.length > 0 &&
                preferences.environments.length > 0;
        }

        return true;
    })();

    return (
        <>
            <motion.button
                type="button"
                className="tg-mascot-launcher"
                onClick={() => setOpen(true)}
                aria-label="Open PackUP Tour Guide"
                animate={{ y: [0, -7, 0] }}
                transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <span className="tg-speech">
                    Where are we travelling today?
                </span>

                <img
                    src="/tour-guide-fox.png"
                    alt="PackUP fox travel guide"
                />
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="tg-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                close();
                            }
                        }}
                    >
                        <motion.section
                            className="tg-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="tg-title"
                            initial={{
                                opacity: 0,
                                y: 24,
                                scale: 0.98
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1
                            }}
                            exit={{
                                opacity: 0,
                                y: 18
                            }}
                        >
                            <button
                                className="tg-close"
                                onClick={close}
                                aria-label="Close Tour Guide"
                            >
                                <X size={19} />
                            </button>

                            <div className="tg-modal-head">
                                <span>
                                    <Compass size={16} />
                                    PACKUP TOUR GUIDE
                                </span>

                                <h2 id="tg-title">
                                    {showResults
                                        ? "Your travel matches"
                                        : "Let's plan your kind of trip."}
                                </h2>

                                <p>
                                    {showResults
                                        ? "Destinations ranked against your preferences."
                                        : "Tell us about your journey and we'll find destinations that fit."}
                                </p>
                            </div>

                            {!showResults ? (
                                <>
                                    <div className="tg-step-label">
                                        STEP {step + 1} OF {totalSteps}
                                    </div>

                                    <div className="tg-progress">
                                        <span
                                            style={{
                                                width: `${((step + 1) / totalSteps) * 100}%`
                                            }}
                                        />
                                    </div>

                                    {step === 0 && (
                                        <div className="tg-step">
                                            <div className="tg-field">
                                                <label htmlFor="tg-starting-city">
                                                    Which city are you travelling from?
                                                </label>

                                                <p className="tg-field-description">
                                                    Select your departure city. It is shown as your origin, but does not yet change ranking or transport estimates.
                                                </p>

                                                <input
                                                    id="tg-starting-city"
                                                    type="text"
                                                    list="tg-city-options"
                                                    autoComplete="off"
                                                    value={preferences.startingCity}
                                                    onChange={(event) =>
                                                        update("startingCity", event.target.value)
                                                    }
                                                    placeholder="Search city, e.g. Mathura"
                                                    required
                                                />

                                                <datalist id="tg-city-options">
                                                    {cityOptions.map((city) => (
                                                        <option key={city} value={city} />
                                                    ))}
                                                </datalist>
                                            </div>

                                            <div className="tg-field">
                                                <label htmlFor="tg-travelers">
                                                    How many people are travelling?
                                                </label>

                                                <p className="tg-field-description">
                                                    Enter the total number of travellers (1–10).
                                                </p>

                                                <input
                                                    id="tg-travelers"
                                                    type="number"
                                                    min="1"
                                                    max="10"
                                                    step="1"
                                                    value={preferences.travelers}
                                                    onChange={(event) => {
                                                        const value = event.target.value;
                                                        const count = Number(value);

                                                        update("travelers", value);

                                                        if (value !== "" && Number.isInteger(count) && count >= 1 && count <= 10) {
                                                            update("groupSize", getGroupSize(count));
                                                        }
                                                    }}
                                                    required
                                                />

                                                <small>
                                                    Group type: {formatGroupSize(preferences.groupSize)}
                                                </small>
                                            </div>

                                            <div className="tg-field">
                                                <span>What's your budget per person?</span>

                                                <p className="tg-field-description">
                                                    Choose your approximate trip budget.
                                                </p>

                                                <div className="tg-budget-options">
                                                    {budgetOptions.map((option) => (
                                                        <button
                                                            type="button"
                                                            key={option.value}
                                                            className={
                                                                preferences.budget === option.value
                                                                    ? "selected"
                                                                    : ""
                                                            }
                                                            onClick={() =>
                                                                update("budget", option.value)
                                                            }
                                                        >
                                                            <strong>{option.label}</strong>
                                                            <small>{option.description}</small>
                                                        </button>
                                                    ))}
                                                </div>

                                                <small>
                                                    Current estimate: {formatCurrency(preferences.budget)}
                                                    /person
                                                </small>
                                            </div>

                                            <div className="tg-field">
                                                <span>How long can you travel?</span>

                                                <div className="tg-budget-options">
                                                    {durationOptions.map((option) => (
                                                        <button
                                                            type="button"
                                                            key={option.value}
                                                            className={
                                                                preferences.days === option.value
                                                                    ? "selected"
                                                                    : ""
                                                            }
                                                            onClick={() =>
                                                                update("days", option.value)
                                                            }
                                                        >
                                                            <strong>{option.label}</strong>
                                                            <small>{option.description}</small>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {step === 1 && (
                                        <div className="tg-step">
                                            <MultiChoice
                                                label="When are you planning to travel?"
                                                description="Select one or more months. We'll use seasonal information to filter unsuitable destinations."
                                                options={monthOptions}
                                                selected={preferences.months}
                                                onChange={(value) =>
                                                    update("months", value)
                                                }
                                            />

                                            <div className="tg-note">
                                                <Check size={16} />
                                                <span>
                                                    Travelling with {preferences.travelers} {Number(preferences.travelers) === 1 ? "person" : "people"}.
                                                    Group category: <strong>{formatGroupSize(preferences.groupSize)}</strong>.
                                                    This is calculated automatically.
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {step === 2 && (
                                        <div className="tg-step">
                                            <MultiChoice
                                                label="What activities interest you?"
                                                description="Select as many as you like."
                                                options={activityOptions}
                                                selected={preferences.activities}
                                                onChange={(value) =>
                                                    update("activities", value)
                                                }
                                            />

                                            <MultiChoice
                                                label="What kind of places do you prefer?"
                                                description="You can combine mountains, forests, beaches and more."
                                                options={environmentOptions}
                                                selected={preferences.environments}
                                                onChange={(value) =>
                                                    update("environments", value)
                                                }
                                            />
                                        </div>
                                    )}

                                    {step === 3 && (
                                        <div className="tg-step">
                                            <SingleChoice
                                                label="What weather do you prefer?"
                                                description="Choose the climate you would enjoy most."
                                                options={weatherOptions}
                                                value={preferences.weather}
                                                onChange={(value) =>
                                                    update("weather", value)
                                                }
                                            />

                                            <div className="tg-note">
                                                <Sparkles size={16} />

                                                <span>
                                                    Your preferences are processed locally
                                                    using the fuzzy recommendation engine.
                                                    No login or paid API is required.
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="tg-actions">
                                        {step > 0 && (
                                            <button
                                                className="tg-secondary"
                                                onClick={() =>
                                                    setStep((current) => current - 1)
                                                }
                                            >
                                                <ArrowLeft size={16} />
                                                Back
                                            </button>
                                        )}

                                        <button
                                            className="tg-primary"
                                            disabled={!canContinue}
                                            onClick={() => {
                                                if (step < totalSteps - 1) {
                                                    setStep((current) => current + 1);
                                                } else {
                                                    setShowResults(true);
                                                }
                                            }}
                                        >
                                            {step === totalSteps - 1
                                                ? "Find destinations"
                                                : "Continue"}

                                            <ArrowRight size={16} />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="tg-results-summary">
                                        Departure: {preferences.startingCity}
                                        {" · "}
                                        {formatCurrency(preferences.budget)}/person
                                        {" · "}
                                        {preferences.days} days
                                        {" · "}
                                        {preferences.travelers} {Number(preferences.travelers) === 1 ? "traveller" : "travellers"}
                                        {" · "}
                                        {formatGroupSize(preferences.groupSize)}
                                        {" · "}
                                        {formatMonths(preferences.months)}
                                    </div>

                                    <div className="tg-results">
                                        {affordableResults.length > 0 && (
                                            <section>
                                                <h3>Within your estimated budget</h3>

                                                <p>
                                                    These destinations match your preferences
                                                    and fit the destination budget estimates.
                                                </p>

                                                {affordableResults.slice(0, 5).map((place, index) => (
                                                    <DestinationCard
                                                        key={place.id}
                                                        place={place}
                                                        index={index}
                                                        travelers={Number(preferences.travelers)}
                                                    />
                                                ))}
                                            </section>
                                        )}

                                        {higherBudgetResults.length > 0 && (
                                            <section>
                                                <h3>Matches requiring a higher budget</h3>

                                                <p>
                                                    These destinations match your interests,
                                                    but their estimated destination costs exceed
                                                    your current budget.
                                                </p>

                                                {higherBudgetResults.slice(0, 5).map((place, index) => (
                                                    <DestinationCard
                                                        key={place.id}
                                                        place={place}
                                                        index={index}
                                                        travelers={Number(preferences.travelers)}
                                                    />
                                                ))}
                                            </section>
                                        )}

                                        {results.length === 0 && (
                                            <div className="tg-note">
                                                <Sparkles size={18} />
                                                <span>
                                                    We couldn't find destinations with enough
                                                    activity, environment and seasonal matches.
                                                    Try changing your months or preferences.
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="tg-actions">
                                        <button
                                            className="tg-secondary"
                                            onClick={() => {
                                                setShowResults(false);
                                                setStep(0);
                                            }}
                                        >
                                            Edit preferences
                                        </button>

                                        <button
                                            className="tg-primary"
                                            onClick={close}
                                        >
                                            Done
                                        </button>
                                    </div>

                                    <p className="tg-disclaimer">
                                        *Group suitability is currently unverified and does not influence ranking.
                                        Budget figures are indicative destination estimates,
                                        not live prices or complete origin-based travel costs.
                                        The group total multiplies the per-person estimate by
                                        the traveller count; it does not include origin-based
                                        transport fares. Seasonal and group data may
                                        be incomplete. Verify weather, permits, transport,
                                        activity availability and local conditions before booking.
                                    </p>
                                </>
                            )}
                        </motion.section>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
