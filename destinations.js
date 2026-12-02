const destinationGroups = [
  {
    type: "mountains",
    weather: "cold",
    season: "March–June and September–November",
    experiences: ["adventure", "sightseeing", "relaxation"],
    places: [
      ["Manali", "Himachal Pradesh", 14500, 4],
      ["Shimla", "Himachal Pradesh", 12000, 3],
      ["Dharamshala", "Himachal Pradesh", 11000, 3],
      ["McLeod Ganj", "Himachal Pradesh", 10000, 3],
      ["Dalhousie", "Himachal Pradesh", 12000, 3],
      ["Kasol", "Himachal Pradesh", 9500, 3],
      ["Tosh", "Himachal Pradesh", 11000, 3],
      ["Kullu", "Himachal Pradesh", 10000, 3],
      ["Spiti Valley", "Himachal Pradesh", 22000, 7],
      ["Kinnaur", "Himachal Pradesh", 19000, 6],
      ["Chitkul", "Himachal Pradesh", 16000, 5],
      ["Kalpa", "Himachal Pradesh", 15000, 4],
      ["Bir Billing", "Himachal Pradesh", 12000, 3],
      ["Kasauli", "Himachal Pradesh", 10000, 2],
      ["Tirthan Valley", "Himachal Pradesh", 14000, 4],
      ["Narkanda", "Himachal Pradesh", 11000, 3],
      ["Kufri", "Himachal Pradesh", 9500, 2],
      ["Sangla", "Himachal Pradesh", 16000, 5],
      ["Mandi", "Himachal Pradesh", 9000, 2],
      ["Chamba", "Himachal Pradesh", 12000, 3],
      ["Auli", "Uttarakhand", 15000, 4],
      ["Mussoorie", "Uttarakhand", 11000, 3],
      ["Nainital", "Uttarakhand", 12000, 3],
      ["Ranikhet", "Uttarakhand", 11000, 3],
      ["Almora", "Uttarakhand", 10000, 3],
      ["Lansdowne", "Uttarakhand", 9000, 2],
      ["Chopta", "Uttarakhand", 13000, 3],
      ["Munsiyari", "Uttarakhand", 16000, 5],
      ["Kausani", "Uttarakhand", 11000, 3],
      ["Mukteshwar", "Uttarakhand", 11000, 3],
      ["Dhanaulti", "Uttarakhand", 10000, 2],
      ["Pithoragarh", "Uttarakhand", 12000, 4],
      ["Bhimtal", "Uttarakhand", 10000, 2],
      ["Pangot", "Uttarakhand", 10000, 2],
      ["Harsil", "Uttarakhand", 14000, 4],
      ["Valley of Flowers", "Uttarakhand", 18000, 6],
      ["Joshimath", "Uttarakhand", 14000, 4],
      ["Gangotri", "Uttarakhand", 16000, 5],
      ["Yamunotri", "Uttarakhand", 16000, 5],
      ["Badrinath", "Uttarakhand", 17000, 5],
      ["Gulmarg", "Jammu and Kashmir", 20000, 5],
      ["Pahalgam", "Jammu and Kashmir", 18000, 5],
      ["Sonamarg", "Jammu and Kashmir", 19000, 4],
      ["Srinagar", "Jammu and Kashmir", 16000, 4],
      ["Doodhpathri", "Jammu and Kashmir", 15000, 3],
      ["Yusmarg", "Jammu and Kashmir", 14000, 3],
      ["Aru Valley", "Jammu and Kashmir", 17000, 4],
      ["Patnitop", "Jammu and Kashmir", 12000, 3],
      ["Bhaderwah", "Jammu and Kashmir", 13000, 4],
      ["Leh", "Ladakh", 25000, 7],
      ["Nubra Valley", "Ladakh", 26000, 6],
      ["Pangong Lake", "Ladakh", 28000, 6],
      ["Turtuk", "Ladakh", 27000, 7],
      ["Zanskar Valley", "Ladakh", 30000, 8],
      ["Kargil", "Ladakh", 22000, 5],
      ["Tawang", "Arunachal Pradesh", 22000, 6],
      ["Ziro", "Arunachal Pradesh", 20000, 5],
      ["Bomdila", "Arunachal Pradesh", 18000, 5],
      ["Dirang", "Arunachal Pradesh", 17000, 4],
      ["Mechuka", "Arunachal Pradesh", 26000, 7],
      ["Gangtok", "Sikkim", 16000, 5],
      ["Pelling", "Sikkim", 15000, 4],
      ["Lachung", "Sikkim", 19000, 5],
      ["Lachen", "Sikkim", 20000, 5],
      ["Yuksom", "Sikkim", 16000, 4],
      ["Ravangla", "Sikkim", 14000, 3],
      ["Aizawl", "Mizoram", 18000, 5],
      ["Shillong", "Meghalaya", 15000, 5],
      ["Cherrapunji", "Meghalaya", 16000, 4],
      ["Mawlynnong", "Meghalaya", 14000, 3],
      ["Dawki", "Meghalaya", 15000, 3],
      ["Jowai", "Meghalaya", 14000, 3],
      ["Nongriat", "Meghalaya", 17000, 4],
      ["Tura", "Meghalaya", 18000, 5],
      ["Kohima", "Nagaland", 18000, 5],
      ["Dzukou Valley", "Nagaland", 19000, 5],
      ["Mokokchung", "Nagaland", 17000, 4],
      ["Mon", "Nagaland", 18000, 5],
      ["Imphal", "Manipur", 16000, 4],
      ["Ukhrul", "Manipur", 17000, 4],
      ["Tamenglong", "Manipur", 16000, 4],
      ["Haflong", "Assam", 14000, 3],
      ["Diphu", "Assam", 13000, 3]
    ]
  },
  {
    type: "beaches",
    weather: "warm",
    season: "October–March",
    experiences: ["relaxation", "sightseeing", "nightlife"],
    places: [
      ["North Goa", "Goa", 16000, 5],
      ["South Goa", "Goa", 17000, 5],
      ["Palolem", "Goa", 15000, 4],
      ["Agonda", "Goa", 15000, 4],
      ["Anjuna", "Goa", 16000, 4],
      ["Vagator", "Goa", 16000, 4],
      ["Baga", "Goa", 17000, 4],
      ["Calangute", "Goa", 16000, 4],
      ["Gokarna", "Karnataka", 11000, 3],
      ["Murudeshwar", "Karnataka", 10000, 3],
      ["Udupi", "Karnataka", 9500, 3],
      ["Malpe", "Karnataka", 10000, 3],
      ["Kaup", "Karnataka", 9500, 2],
      ["Karwar", "Karnataka", 11000, 3],
      ["Kashid", "Maharashtra", 10000, 2],
      ["Alibaug", "Maharashtra", 10000, 2],
      ["Ganpatipule", "Maharashtra", 11000, 3],
      ["Tarkarli", "Maharashtra", 13000, 3],
      ["Malvan", "Maharashtra", 12000, 3],
      ["Diveagar", "Maharashtra", 9500, 2],
      ["Dapoli", "Maharashtra", 10000, 3],
      ["Harihareshwar", "Maharashtra", 9500, 2],
      ["Vengurla", "Maharashtra", 12000, 3],
      ["Daman", "Dadra and Nagar Haveli and Daman and Diu", 10000, 2],
      ["Diu", "Dadra and Nagar Haveli and Daman and Diu", 12000, 3],
      ["Pondicherry", "Puducherry", 12000, 3],
      ["Mahabalipuram", "Tamil Nadu", 11000, 2],
      ["Rameswaram", "Tamil Nadu", 13000, 3],
      ["Kanyakumari", "Tamil Nadu", 11000, 3],
      ["Marina Beach", "Tamil Nadu", 7000, 2],
      ["Varkala", "Kerala", 14000, 4],
      ["Kovalam", "Kerala", 14000, 3],
      ["Alappuzha", "Kerala", 12500, 3],
      ["Marari Beach", "Kerala", 14000, 3],
      ["Kochi", "Kerala", 11000, 3],
      ["Bekal", "Kerala", 13000, 3],
      ["Kannur", "Kerala", 11000, 3],
      ["Kozhikode", "Kerala", 10000, 3],
      ["Lakshadweep", "Lakshadweep", 35000, 6],
      ["Agatti Island", "Lakshadweep", 38000, 6],
      ["Bangaram Island", "Lakshadweep", 42000, 6],
      ["Havelock Island", "Andaman and Nicobar Islands", 28000, 6],
      ["Neil Island", "Andaman and Nicobar Islands", 26000, 5],
      ["Port Blair", "Andaman and Nicobar Islands", 22000, 4],
      ["Baratang Island", "Andaman and Nicobar Islands", 25000, 4],
      ["Ross Island", "Andaman and Nicobar Islands", 23000, 3],
      ["Long Island", "Andaman and Nicobar Islands", 27000, 5]
    ]
  },
  {
    type: "forests",
    weather: "pleasant",
    season: "October–May",
    experiences: ["adventure", "sightseeing", "relaxation"],
    places: [
      ["Wayanad", "Kerala", 13500, 4],
      ["Thekkady", "Kerala", 14000, 3],
      ["Munnar", "Kerala", 15000, 4],
      ["Gavi", "Kerala", 15000, 3],
      ["Silent Valley", "Kerala", 14000, 3],
      ["Nagarhole", "Karnataka", 14000, 3],
      ["Bandipur", "Karnataka", 15000, 3],
      ["Coorg", "Karnataka", 14000, 4],
      ["Chikmagalur", "Karnataka", 13000, 4],
      ["Sakleshpur", "Karnataka", 12000, 3],
      ["Dandeli", "Karnataka", 13000, 3],
      ["Agumbe", "Karnataka", 11000, 3],
      ["Kabini", "Karnataka", 18000, 3],
      ["BR Hills", "Karnataka", 13000, 3],
      ["Jungle Lodges", "Karnataka", 16000, 3],
      ["Pench", "Madhya Pradesh", 17000, 3],
      ["Kanha", "Madhya Pradesh", 18000, 4],
      ["Bandhavgarh", "Madhya Pradesh", 19000, 4],
      ["Panna", "Madhya Pradesh", 14000, 3],
      ["Satpura", "Madhya Pradesh", 16000, 3],
      ["Amarkantak", "Madhya Pradesh", 11000, 3],
      ["Pachmarhi", "Madhya Pradesh", 13000, 3],
      ["Tadoba", "Maharashtra", 17000, 3],
      ["Melghat", "Maharashtra", 14000, 3],
      ["Chikhaldara", "Maharashtra", 10000, 3],
      ["Sanjay Gandhi National Park", "Maharashtra", 8000, 2],
      ["Ranthambore", "Rajasthan", 17000, 3],
      ["Sariska", "Rajasthan", 13000, 2],
      ["Keoladeo", "Rajasthan", 9000, 2],
      ["Jim Corbett", "Uttarakhand", 16000, 3],
      ["Rajaji National Park", "Uttarakhand", 12000, 2],
      ["Dudhwa", "Uttar Pradesh", 13000, 3],
      ["Valmiki Tiger Reserve", "Bihar", 12000, 3],
      ["Jaldapara", "West Bengal", 14000, 3],
      ["Gorumara", "West Bengal", 13000, 3],
      ["Sundarbans", "West Bengal", 16000, 4],
      ["Buxa", "West Bengal", 12000, 3],
      ["Manas", "Assam", 16000, 3],
      ["Kaziranga", "Assam", 17000, 3],
      ["Nameri", "Assam", 14000, 3],
      ["Dibru-Saikhowa", "Assam", 15000, 3],
      ["Namdapha", "Arunachal Pradesh", 22000, 6],
      ["Dibang Valley", "Arunachal Pradesh", 25000, 7],
      ["Khangchendzonga National Park", "Sikkim", 20000, 5],
      ["Nokrek", "Meghalaya", 15000, 4],
      ["Balpakram", "Meghalaya", 16000, 4],
      ["Keibul Lamjao", "Manipur", 13000, 3],
      ["Dampa Tiger Reserve", "Mizoram", 17000, 4],
      ["Kawal", "Telangana", 12000, 3],
      ["Amrabad", "Telangana", 13000, 3],
      ["Nallamala Forest", "Andhra Pradesh", 12000, 3],
      ["Simlipal", "Odisha", 15000, 3],
      ["Bhitarkanika", "Odisha", 14000, 3],
      ["Satkosia", "Odisha", 13000, 3],
      ["Kanger Valley", "Chhattisgarh", 13000, 3],
      ["Barnawapara", "Chhattisgarh", 11000, 2],
      ["Achanakmar", "Chhattisgarh", 12000, 3],
      ["Gir", "Gujarat", 17000, 3],
      ["Blackbuck National Park", "Gujarat", 11000, 2],
      ["Little Rann of Kutch", "Gujarat", 14000, 3],
      ["Great Rann of Kutch", "Gujarat", 16000, 3],
      ["Mount Abu", "Rajasthan", 12000, 3]
    ]
  },
  {
    type: "cities",
    weather: "warm",
    season: "October–March",
    experiences: ["sightseeing", "relaxation", "nightlife"],
    places: [
      ["Jaipur", "Rajasthan", 8500, 3],
      ["Udaipur", "Rajasthan", 11000, 3],
      ["Jodhpur", "Rajasthan", 10000, 3],
      ["Jaisalmer", "Rajasthan", 13000, 3],
      ["Bikaner", "Rajasthan", 9500, 2],
      ["Pushkar", "Rajasthan", 9000, 2],
      ["Ajmer", "Rajasthan", 8500, 2],
      ["Chittorgarh", "Rajasthan", 9000, 2],
      ["Bundi", "Rajasthan", 9000, 2],
      ["Mandawa", "Rajasthan", 9500, 2],
      ["Agra", "Uttar Pradesh", 8000, 2],
      ["Varanasi", "Uttar Pradesh", 9000, 3],
      ["Lucknow", "Uttar Pradesh", 8000, 2],
      ["Prayagraj", "Uttar Pradesh", 8000, 2],
      ["Mathura", "Uttar Pradesh", 7000, 2],
      ["Vrindavan", "Uttar Pradesh", 7000, 2],
      ["Ayodhya", "Uttar Pradesh", 8500, 2],
      ["Fatehpur Sikri", "Uttar Pradesh", 8000, 2],
      ["Delhi", "Delhi", 9000, 3],
      ["Amritsar", "Punjab", 9000, 2],
      ["Chandigarh", "Chandigarh", 9000, 2],
      ["Patiala", "Punjab", 8500, 2],
      ["Ludhiana", "Punjab", 8000, 2],
      ["Kolkata", "West Bengal", 9500, 3],
      ["Darjeeling", "West Bengal", 14000, 4],
      ["Kalimpong", "West Bengal", 12000, 3],
      ["Murshidabad", "West Bengal", 9500, 2],
      ["Bishnupur", "West Bengal", 8500, 2],
      ["Bodh Gaya", "Bihar", 8000, 2],
      ["Patna", "Bihar", 7500, 2],
      ["Rajgir", "Bihar", 8500, 2],
      ["Nalanda", "Bihar", 8000, 2],
      ["Vaishali", "Bihar", 7500, 2],
      ["Gaya", "Bihar", 8000, 2],
      ["Ranchi", "Jharkhand", 8500, 2],
      ["Deoghar", "Jharkhand", 8500, 2],
      ["Jamshedpur", "Jharkhand", 8500, 2],
      ["Bhubaneswar", "Odisha", 9000, 2],
      ["Puri", "Odisha", 10000, 3],
      ["Konark", "Odisha", 9500, 2],
      ["Cuttack", "Odisha", 8500, 2],
      ["Hyderabad", "Telangana", 10000, 3],
      ["Warangal", "Telangana", 9000, 2],
      ["Bengaluru", "Karnataka", 11000, 3],
      ["Mysuru", "Karnataka", 10000, 2],
      ["Hampi", "Karnataka", 12000, 3],
      ["Badami", "Karnataka", 11000, 3],
      ["Pattadakal", "Karnataka", 10000, 2],
      ["Vijayapura", "Karnataka", 9500, 2],
      ["Chennai", "Tamil Nadu", 10000, 3],
      ["Madurai", "Tamil Nadu", 9500, 2],
      ["Thanjavur", "Tamil Nadu", 9000, 2],
      ["Kanchipuram", "Tamil Nadu", 8500, 2],
      ["Tiruchirappalli", "Tamil Nadu", 9000, 2],
      ["Coimbatore", "Tamil Nadu", 9500, 2],
      ["Kochi", "Kerala", 11000, 3],
      ["Thiruvananthapuram", "Kerala", 10000, 3],
      ["Thrissur", "Kerala", 9000, 2],
      ["Ahmedabad", "Gujarat", 9000, 2],
      ["Vadodara", "Gujarat", 9000, 2],
      ["Bhuj", "Gujarat", 11000, 3],
      ["Dwarka", "Gujarat", 11000, 3],
      ["Somnath", "Gujarat", 10000, 2],
      ["Junagadh", "Gujarat", 9500, 2],
      ["Surat", "Gujarat", 9000, 2],
      ["Mumbai", "Maharashtra", 13000, 3],
      ["Pune", "Maharashtra", 10000, 2],
      ["Nashik", "Maharashtra", 9500, 2],
      ["Aurangabad", "Maharashtra", 10000, 3],
      ["Kolhapur", "Maharashtra", 9000, 2],
      ["Nagpur", "Maharashtra", 9000, 2],
      ["Indore", "Madhya Pradesh", 9000, 2],
      ["Bhopal", "Madhya Pradesh", 9000, 2],
      ["Gwalior", "Madhya Pradesh", 9500, 2],
      ["Orchha", "Madhya Pradesh", 9500, 2],
      ["Khajuraho", "Madhya Pradesh", 11000, 3],
      ["Sanchi", "Madhya Pradesh", 9000, 2],
      ["Jabalpur", "Madhya Pradesh", 9500, 2],
      ["Raipur", "Chhattisgarh", 8500, 2],
      ["Bilaspur", "Chhattisgarh", 8500, 2],
      ["Visakhapatnam", "Andhra Pradesh", 11000, 3],
      ["Vijayawada", "Andhra Pradesh", 9000, 2],
      ["Tirupati", "Andhra Pradesh", 10000, 2],
      ["Amaravati", "Andhra Pradesh", 9000, 2],
      ["Rajahmundry", "Andhra Pradesh", 9000, 2],
      ["Panaji", "Goa", 12000, 3],
      ["Imphal", "Manipur", 15000, 4],
      ["Aizawl", "Mizoram", 16000, 4],
      ["Kohima", "Nagaland", 17000, 4],
      ["Agartala", "Tripura", 12000, 3],
      ["Itanagar", "Arunachal Pradesh", 16000, 4],
      ["Guwahati", "Assam", 11000, 3],
      ["Dibrugarh", "Assam", 12000, 3],
      ["Jorhat", "Assam", 11000, 3],
      ["Sivasagar", "Assam", 11000, 2],
      ["Gangtok", "Sikkim", 15000, 4],
      ["Pelling", "Sikkim", 15000, 4],
      ["Amarkantak", "Madhya Pradesh", 11000, 3],
      ["Diu", "Dadra and Nagar Haveli and Daman and Diu", 12000, 3],
      ["Silvassa", "Dadra and Nagar Haveli and Daman and Diu", 10000, 2],
      ["Kavaratti", "Lakshadweep", 35000, 6],
      ["Port Blair", "Andaman and Nicobar Islands", 22000, 4],
      ["Puducherry", "Puducherry", 12000, 3]
    ]
  }
];

const getDuration = (days) => {
  if (days <= 2) return "weekend";
  if (days <= 5) return "3–5 days";
  if (days <= 7) return "1 week";
  return "longer";
};

const getDescription = (type) => {
  const descriptions = {
    mountains: "Explore mountain landscapes, scenic viewpoints and local culture.",
    beaches: "Enjoy coastal scenery, beaches, water activities and local food.",
    forests: "Discover green landscapes, nature trails and wildlife experiences.",
    cities: "Explore local culture, historic landmarks, markets and food."
  };

  return descriptions[type];
};

const getHighlights = (type) => {
  const highlights = {
    mountains: ["Scenic viewpoints", "Local trails", "Cultural experiences"],
    beaches: ["Coastal views", "Beach activities", "Local seafood and cuisine"],
    forests: ["Nature trails", "Wildlife experiences", "Scenic landscapes"],
    cities: ["Historic landmarks", "Local markets", "Regional cuisine"]
  };

  return highlights[type];
};

// Explicit destination profiles. Activities are only credited when listed here.
// Destinations without a profile receive no activity-match credit until verified.
const destinationProfiles = {
  "Manali|Himachal Pradesh": {
    activities: ["sightseeing", "trekking / hiking", "camping", "adventure sports", "photography", "road trips"],
    environments: ["mountains", "rivers", "villages"]
  },
  "Kasol|Himachal Pradesh": {
    activities: ["trekking / hiking", "camping", "photography", "relaxation"],
    environments: ["mountains", "rivers", "villages"]
  },
  "Tosh|Himachal Pradesh": {
    activities: ["trekking / hiking", "camping", "photography"],
    environments: ["mountains", "villages"]
  },
  "Spiti Valley|Himachal Pradesh": {
    activities: ["trekking / hiking", "camping", "photography", "road trips", "sightseeing"],
    environments: ["mountains", "deserts", "villages"]
  },
  "Bir Billing|Himachal Pradesh": {
    activities: ["adventure sports", "paragliding", "sightseeing", "photography"],
    environments: ["mountains", "villages"]
  },
  "Tirthan Valley|Himachal Pradesh": {
    activities: ["trekking / hiking", "camping", "fishing", "photography", "relaxation"],
    environments: ["mountains", "forests", "rivers"]
  },
  "Auli|Uttarakhand": {
    activities: ["trekking / hiking", "skiing", "photography", "sightseeing"],
    environments: ["mountains"]
  },
  "Chopta|Uttarakhand": {
    activities: ["trekking / hiking", "camping", "photography"],
    environments: ["mountains", "forests"]
  },
  "Valley of Flowers|Uttarakhand": {
    activities: ["trekking / hiking", "photography", "sightseeing"],
    environments: ["mountains", "forests"]
  },
  "Nainital|Uttarakhand": {
    activities: ["sightseeing", "boating", "photography", "relaxation"],
    environments: ["mountains", "lakes and rivers"]
  },
  "Dawki|Meghalaya": {
    activities: ["boating", "camping", "photography", "sightseeing"],
    environments: ["forests", "lakes and rivers", "villages"]
  },
  "Nongriat|Meghalaya": {
    activities: ["trekking / hiking", "photography", "sightseeing"],
    environments: ["forests", "villages"]
  },
  "Cherrapunji|Meghalaya": {
    activities: ["trekking / hiking", "photography", "sightseeing"],
    environments: ["forests", "villages"]
  },
  "North Goa|Goa": {
    activities: ["water sports", "nightlife", "food exploration", "relaxation", "sightseeing"],
    environments: ["beaches", "cities"]
  },
  "South Goa|Goa": {
    activities: ["water sports", "relaxation", "food exploration", "sightseeing", "photography"],
    environments: ["beaches", "villages"]
  },
  "Palolem|Goa": {
    activities: ["water sports", "relaxation", "food exploration", "photography"],
    environments: ["beaches"]
  },
  "Gokarna|Karnataka": {
    activities: ["trekking / hiking", "relaxation", "sightseeing", "photography"],
    environments: ["beaches", "villages"]
  },
  "Tarkarli|Maharashtra": {
    activities: ["water sports", "scuba diving", "snorkelling", "relaxation", "photography"],
    environments: ["beaches", "lakes and rivers"]
  },
  "Dandeli|Karnataka": {
    activities: ["water sports", "rafting", "wildlife / safari", "camping", "adventure sports"],
    environments: ["forests", "rivers"]
  },
  "Kabini|Karnataka": {
    activities: ["wildlife / safari", "photography", "boating", "relaxation"],
    environments: ["forests", "lakes and rivers"]
  },
  "Nagarhole|Karnataka": {
    activities: ["wildlife / safari", "photography", "sightseeing"],
    environments: ["forests"]
  },
  "Bandipur|Karnataka": {
    activities: ["wildlife / safari", "photography", "sightseeing"],
    environments: ["forests"]
  },
  "Pench|Madhya Pradesh": {
    activities: ["wildlife / safari", "photography"],
    environments: ["forests"]
  },
  "Kanha|Madhya Pradesh": {
    activities: ["wildlife / safari", "photography"],
    environments: ["forests"]
  },
  "Bandhavgarh|Madhya Pradesh": {
    activities: ["wildlife / safari", "photography"],
    environments: ["forests"]
  },
  "Tadoba|Maharashtra": {
    activities: ["wildlife / safari", "photography"],
    environments: ["forests"]
  },
  "Ranthambore|Rajasthan": {
    activities: ["wildlife / safari", "photography", "historical places"],
    environments: ["forests", "deserts"]
  },
  "Jim Corbett|Uttarakhand": {
    activities: ["wildlife / safari", "photography", "sightseeing"],
    environments: ["forests", "rivers"]
  },
  "Kaziranga|Assam": {
    activities: ["wildlife / safari", "photography"],
    environments: ["forests", "villages"]
  },
  "Sundarbans|West Bengal": {
    activities: ["wildlife / safari", "boating", "photography"],
    environments: ["forests", "lakes and rivers"]
  },
  "Jaipur|Rajasthan": {
    activities: ["historical places", "sightseeing", "food exploration", "photography", "shopping"],
    environments: ["cities", "deserts"]
  },
  "Udaipur|Rajasthan": {
    activities: ["historical places", "sightseeing", "food exploration", "photography", "boating"],
    environments: ["cities", "lakes and rivers"]
  },
  "Jaisalmer|Rajasthan": {
    activities: ["historical places", "sightseeing", "desert safari", "camping", "photography"],
    environments: ["cities", "deserts"]
  },
  "Agra|Uttar Pradesh": {
    activities: ["historical places", "sightseeing", "photography", "food exploration"],
    environments: ["cities"]
  },
  "Varanasi|Uttar Pradesh": {
    activities: ["historical places", "sightseeing", "food exploration", "photography", "spiritual tourism"],
    environments: ["cities", "lakes and rivers"]
  },
  "Mathura|Uttar Pradesh": {
    activities: ["historical places", "sightseeing", "food exploration", "spiritual tourism"],
    environments: ["cities"]
  },
  "Vrindavan|Uttar Pradesh": {
    activities: ["historical places", "sightseeing", "food exploration", "spiritual tourism"],
    environments: ["cities"]
  },
  "Patna|Bihar": {
    activities: ["historical places", "sightseeing", "food exploration"],
    environments: ["cities", "lakes and rivers"]
  },
  "Nalanda|Bihar": {
    activities: ["historical places", "sightseeing", "photography"],
    environments: ["cities", "villages"]
  },
  "Bodh Gaya|Bihar": {
    activities: ["historical places", "sightseeing", "spiritual tourism"],
    environments: ["cities"]
  },
  "Hampi|Karnataka": {
    activities: ["historical places", "sightseeing", "cycling", "photography"],
    environments: ["cities", "villages"]
  },
  "Pondicherry|Puducherry": {
    activities: ["sightseeing", "food exploration", "relaxation", "photography"],
    environments: ["beaches", "cities"]
  }
};
// No verified destination-specific seasonality records were included in this dataset.
// Keep these placeholders explicit instead of inventing best/unsafe travel months.
const destinationSeasonality = {};

const unverifiedSeasonality = {
  bestMonths: [],
  acceptableMonths: [],
  unsuitableMonths: [],
  notes:
    "Seasonality has not been verified for this destination. Check local weather, access and activity availability before booking."
};

const estimatedSeasonalityByType = {
  mountains: unverifiedSeasonality,
  beaches: unverifiedSeasonality,
  forests: unverifiedSeasonality,
  cities: unverifiedSeasonality
};

const unknownGroupSuitability = {
  solo: "unknown",
  couple: "unknown",
  smallGroup: "unknown",
  largeGroup: "unknown"
};

export const destinations = destinationGroups.flatMap((group) =>
  group.places.map(([name, state, budget, days]) => {
    const id = `${name}-${state}-${group.type}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const profile = destinationProfiles[`${name}|${state}`];
    const seasonality = destinationSeasonality[`${name}|${state}`];
    const estimatedSeasonality = estimatedSeasonalityByType[group.type];

    return {
      id,
      name,
      state,
      type: group.type,
      weather: group.weather,

      // Legacy field retained for compatibility.
      experiences: [...group.experiences],

      activities: profile?.activities ?? [],
      environments: profile?.environments ?? [group.type],
      profileVerified: Boolean(profile),

      budget,
      days,
      duration: getDuration(days),
      description: getDescription(group.type),
      highlights: getHighlights(group.type),
      season: group.season,

      // Only verified destination-specific seasonality can trigger hard exclusions.
      // Category-level fallback data is intentionally unverified.
      seasonality: seasonality
        ? {
            ...seasonality,
            confidence: "destination-specific",
            hardExclude: true
          }
        : {
            ...estimatedSeasonality,
            activityMonths: {},
            notes:
              "Broad category estimate only. Verify local weather, access and activity availability before booking.",
            confidence: "unverified",
            hardExclude: false
          },

      // Do not assume group suitability without reliable information.
      groupSuitability: { ...unknownGroupSuitability }
    };
  })
);
