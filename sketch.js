let sentence = "X";
let len = 6;
let angle;

let wind = 0;

let isWinter = true;
let isSpring = false;
let isSummer = false;
let isFall = false;

// Day of the Year Each Season Starts
let springStart = 79; // Mar 20
let summerStart = 172; // Jun 21
let fallStart = 265; // Sep 22
let winterStart = 355; // Dec 21

let seasonProgress = 0;

// Calendar
let calendarDate;
let dayOffset = 0;
let holiday = null;

// Calendar Events
let holidays = [
  { name: "New Year's Day", month: 1, start: 1, end: 1, draw: drawNewYear },
  { name: "Valentine's Day", month: 2, start: 14, end: 14, draw: drawValentines },
  { name: "Easter", check: isEaster, draw: drawEaster },
  { name: "Fourth of July", month: 7, start: 4, end: 4, draw: drawFourthOfJuly },
  { name: "Halloween", month: 10, start: 31, end: 31, draw: drawHalloween },
  { name: "Thanksgiving", check: isThanksgiving, draw: drawThanksgiving },
  { name: "Christmas Eve", month: 12, start: 24, end: 24, draw: drawSanta },
  { name: "Christmas Day", month: 12, start: 25, end: 25, draw: drawChristmasBanner },
  { name: "New Year's Eve", month: 12, start: 31, end: 31, draw: drawNewYear },
];

// Location (Default: Nashville)
let latitude = 36.1627;
let longitude = -86.7816;
let placeName = "Nashville";

// Location Services
let watchingLocation = false;
let locationFound = false;
let townName = "Your location";
let locationWatch;

// Demo Places (L Key)
let demoPlaces = [
  { name: "Nashville", latitude: 36.1627, longitude: -86.7816 },
  { name: "Sydney", latitude: -33.87, longitude: 151.21 },
  { name: "Reykjavik", latitude: 64.15, longitude: -21.94 },
  { name: "Tokyo", latitude: 35.68, longitude: 139.69 },
];
let placeIndex = 0;

// Weather Data (Open-Meteo)
let weatherCode;
let weatherText = "Loading weather...";
let temperature;
let windSpeed = 0;
let cloudCover = 0;
let snowDepth = 0;

// Sun + Moon Clock
let sunrises = [];
let sunsets = [];
let utcOffset = -new Date().getTimezoneOffset() * 60; // Seconds From UTC (This Computer Until the API Answers)
let sunTime = 0.5; // 0 = Sunrise, 1 = Sunset
let moonTime = 0.5; // 0 = Sunset, 1 = Next Sunrise
let daylight = 1; // 1 = Day, 0 = Night (Fades at Dawn + Dusk)

// Weather Goals (0 to 1)
let rainGoal = 0;
let snowGoal = 0;
let fogGoal = 0;
let stormGoal = 0;

// Demo Weather (W Key)
let demoWeather = [
  { code: 0, clouds: 0, mph: 3 },
  { code: 2, clouds: 50, mph: 8 },
  { code: 45, clouds: 100, mph: 2 },
  { code: 63, clouds: 100, mph: 14 },
  { code: 75, clouds: 100, mph: 18 },
  { code: 95, clouds: 100, mph: 30 },
];
let demoIndex = -1;
let flipNight = false;

// p5 Editor: Key Commands On · No Keep Awake
let inEditor = window.location.origin.endsWith("p5js.org");

// Full Screen + Leave Playing
let started = false;
let keepAwake = false;
let lastActive = 0;
let touchScreen = false;
let credit;
let controlsShowing = false;
let musicButtonTapped = false;

// Welcome Screen
let introStart = -1;
let introLength = 5000;
let introFade = 1500;

// Where the Info Card Ends
let infoRight = 300;
let infoBottom = 120;

// Title Font (Sacramento)
let scriptFont;
let scriptFontURL = "https://cdn.jsdelivr.net/npm/@fontsource/sacramento@5.3.0/files/sacramento-latin-400-normal.woff";

// Holiday Title Styles
let holidayThemes = [
  { name: "New Year's", font: "cinzel-decorative", weight: 700, scale: 0.8, fill: [250, 210, 110], outline: [60, 40, 10], icon: "sparkle" },
  { name: "Valentine's Day", font: "pacifico", weight: 400, scale: 0.85, fill: [235, 80, 140], outline: [255, 255, 255], icon: "heart" },
  { name: "Easter", font: "sniglet", weight: 800, scale: 0.9, fill: [175, 145, 230], outline: [255, 240, 150], icon: "egg" },
  { name: "Fourth of July", font: "alfa-slab-one", weight: 400, scale: 0.8, fill: [200, 35, 45], outline: [255, 255, 255], icon: "star" },
  { name: "Halloween", font: "creepster", weight: 400, scale: 1, fill: [245, 130, 30], outline: [20, 15, 20], icon: "pumpkin" },
  { name: "Thanksgiving", font: "lobster", weight: 400, scale: 0.95, fill: [215, 110, 35], outline: [255, 240, 215], icon: "leaf" },
  { name: "Christmas", font: "mountains-of-christmas", weight: 700, scale: 1.1, fill: [205, 35, 45], outline: [255, 255, 255], icon: "holly" },
];

// Season Amounts (0 to 1)
let leafAmount = 0;
let blossomAmount = 0;
let turnAmount = 0;
let dropAmount = 0;

// Weather Amounts (0 to 1)
let snowAmount = 0;
let snowfall = 0;
let rainAmount = 0;
let sunAmount = 0;
let windAmount = 0;
let cloudAmount = 0;
let fogAmount = 0;
let stormAmount = 0;
let nightAmount = 0;
let flash = 0;

let leaves = [];
let leafIndex = 0;
let lightSpots = [];

let snowflakes = [];
let petals = [];
let fallingLeaves = [];

let winterSky, springSky, summerSky, fallSky, stormSky, nightSky;
let dirtColor, springGrass, summerGrass, fallGrass;
let budColor, leafColor, blossomColor;
let fallColors;
let seasonSky, groundColor;

let lightColors = [
  [255, 70, 70],
  [80, 220, 110],
  [255, 210, 80],
  [90, 170, 255],
];

function setup() {
  createCanvas(600, 600);

  // Apple-Style Text Font
  textFont("system-ui");
  loadFonts();

  // Weather API Credit (Required)
  credit = createA("https://open-meteo.com/", "Weather data by Open-Meteo.com", "_blank");
  credit.style("position", "fixed");
  credit.style("right", "6px");
  credit.style("font", "11px -apple-system, system-ui, sans-serif");
  credit.style("color", "white");

  fitToWindow();
  touchScreen = navigator.maxTouchPoints > 0;
  angle = radians(28);

  for (let i = 0; i < 4; i++) {
    generate();
  }

  // Sky
  winterSky = color(170, 185, 205);
  springSky = color(175, 215, 240);
  summerSky = color(95, 165, 235);
  fallSky = color(240, 180, 110);
  stormSky = color(110, 115, 125);
  nightSky = color(15, 20, 45);

  // Ground
  dirtColor = color(105, 98, 88);
  springGrass = color(130, 190, 95);
  summerGrass = color(65, 135, 50);
  fallGrass = color(160, 125, 65);

  // Leaves
  budColor = color(170, 210, 100);
  leafColor = color(55, 120, 45);
  blossomColor = color(250, 190, 210);

  fallColors = [
    color(200, 60, 30),
    color(225, 115, 30),
    color(235, 180, 50),
    color(150, 70, 35),
  ];

  // One Leaf Per Branch Tip (X)
  let tips = 0;
  for (let c of sentence) {
    if (c === "X") {
      tips++;
    }
  }

  // 5 Limbs
  for (let i = 0; i < tips * 5; i++) {
    leaves.push(makeLeaf());
  }

  // Snowflakes
  for (let i = 0; i < 100; i++) {
    snowflakes.push(makeParticle(random(width), random(height)));
  }

  // Petals
  for (let i = 0; i < 40; i++) {
    petals.push(makeParticle(random(width / 2 - 200, width / 2 + 200), random(200, height - 60)));
  }

  // Falling Leaves
  for (let i = 0; i < 40; i++) {
    fallingLeaves.push(makeParticle(random(width / 2 - 200, width / 2 + 200), random(180, height - 60)));
  }

  // Weather Now, Then Every 15 Minutes
  getWeather();
  setInterval(getWeather, 15 * 60 * 1000);

  // Ask for Location Right Away (Most People Never Tap)
  startLocation();

  // Keep Screen On After Switching Tabs
  document.addEventListener("visibilitychange", keepScreenOn);

  // New Location After Switching Back
  document.addEventListener("visibilitychange", refreshLocation);
}

function draw() {
  updateCalendar();

  // Advent Decorations
  updateAdvent();

  updateSkyClock();
  updateWeather();
  updateMusic();

  // Reset Amounts
  leafAmount = 0;
  blossomAmount = 0;
  turnAmount = 0;
  dropAmount = 0;

  if (isWinter === true) {
    setWinter();
  } else if (isSpring === true) {
    setSpring();
  } else if (isSummer === true) {
    setSummer();
  } else if (isFall === true) {
    setFall();
  }

  drawScene();
  drawAdventDoor();
  drawInfo();

  // Weather Credit: Bottom-Right Corner (Above the Controls Bar When It Shows)
  let lift = 0;
  if (controlsShowing === true) {
    lift = 24;
  }
  credit.style("bottom", round(lift * windowWidth / width) + 4 + "px");

  // Welcome Screen
  drawIntro();

  if (introDone() === true) {
    credit.show();
  } else {
    credit.hide();
  }

  // Hide the Mouse When It Stops Moving
  if (started === true && millis() - lastActive > 3000) {
    noCursor();
  } else {
    cursor(ARROW);
  }
}

// Music Button Reacts the Moment a Finger Touches It
function mousePressed() {
  lastActive = millis();
  musicButtonTapped = false;

  if (musicButtonShowing() === true && clickedMusicButton() === true) {
    musicButtonTapped = true;
  }
}

// Phones Allow Sound When the Finger Lifts
function mouseReleased() {
  startAudio();
}

function mouseClicked() {
  // Sound Ready (Music Waits for the ♪)
  startAudio();
  skipIntro();
  lastActive = millis();

  // Music Button Already Handled (a First Tap There Still Starts the Show)
  if (musicButtonTapped === true && started === true) {
    return;
  }

  // Start: Full Screen + Location
  started = true;
  keepAwake = true;

  if (document.fullscreenEnabled === true) {
    fullscreen(true);
  }

  keepScreenOn();

  if (watchingLocation === false) {
    startLocation();
  }
}

function mouseMoved() {
  lastActive = millis();
}

function keyPressed() {
  lastActive = millis();
  startAudio();
  skipIntro();

  // Website: No Key Commands
  if (inEditor === false) {
    return;
  }

  // Christmas Music On/Off (December)
  if ((key === "s" || key === "S") && holidayActive() === true) {
    musicOn = !musicOn;
  }

  // Next Holiday
  if (key === "h" || key === "H") {
    jumpToNextHoliday();
  }

  // Cycle Demo Weather
  if (key === "w" || key === "W") {
    demoIndex++;

    if (demoIndex >= demoWeather.length) {
      demoIndex = -1;
    }
  }

  // Flip Day + Night
  if (key === "n" || key === "N") {
    flipNight = !flipNight;
  }

  // Next Demo Place
  if (key === "l" || key === "L") {
    placeIndex = (placeIndex + 1) % demoPlaces.length;

    let place = demoPlaces[placeIndex];
    changeLocation(place.latitude, place.longitude, place.name);
  }

  // Back to Today + Live Weather
  if (key === "t" || key === "T") {
    dayOffset = 0;
    demoIndex = -1;
    flipNight = false;
  }
}

// Fill Any Screen
function fitToWindow() {
  if (windowWidth === 0 || windowHeight === 0) {
    return;
  }

  let sceneHeight = 600;
  let sceneWidth = sceneHeight * windowWidth / windowHeight;

  // Tall Phone Screens
  if (sceneWidth < 420) {
    sceneWidth = 420;
    sceneHeight = sceneWidth * windowHeight / windowWidth;
  }

  // Very Wide Windows
  sceneWidth = min(sceneWidth, 2400);

  resizeCanvas(round(sceneWidth), round(sceneHeight));

  // Sharp on Any Screen
  pixelDensity(min(displayDensity(), 2) * windowWidth / width);

  // Stretch the Canvas to Fill the Window
  drawingContext.canvas.style.width = windowWidth + "px";
  drawingContext.canvas.style.height = windowHeight + "px";
}

function windowResized() {
  fitToWindow();
}

// Keep the Screen Awake
async function keepScreenOn() {
  if (keepAwake === false || document.visibilityState !== "visible") {
    return;
  }

  // p5 Editor Can't Keep the Screen On
  if (inEditor === true) {
    return;
  }

  try {
    await navigator.wakeLock.request("screen");
  } catch (error) {
    console.log("Screen may still sleep:", error.message);
  }
}

// When Controls Show
function uiVisible() {
  if (started === false) {
    return true;
  }

  return millis() - lastActive < 3000;
}

// Music Button Size (Bigger on Phones for Fingers)
function musicButtonSize() {
  if (touchScreen === true) {
    return 48;
  }

  return 28;
}

// Music Button Shows With the Controls (Always on Phones, No Mouse to Bring It Back)
function musicButtonShowing() {
  return uiVisible() === true || touchScreen === true;
}

// Sound Actually Playing (Not Before the First Tap)
function musicPlaying() {
  return musicOn === true && audio !== undefined && audio.state === "running";
}

// Music Button
function drawMusicButton() {
  if (adventDay === 0) {
    return;
  }

  let size = musicButtonSize();
  let x = width - 10 - size / 2;
  let y = 10 + size / 2;

  push();
  noStroke();
  textAlign(CENTER, CENTER);

  fill(0, 130);
  circle(x, y, size);

  if (musicPlaying() === true) {
    fill(255);
  } else {
    fill(255, 90);
  }
  textSize(size * 0.57);
  text("♪", x, y);

  // Muted: Slash Through the Note
  if (musicPlaying() === false) {
    stroke(255);
    strokeWeight(size * 0.06);
    line(x - size * 0.28, y + size * 0.28, x + size * 0.28, y - size * 0.28);
  }

  pop();
}

function clickedMusicButton() {
  let size = musicButtonSize();
  let x = width - 10 - size / 2;
  let y = 10 + size / 2;

  // Fingers Get Extra Room Around the Button
  let extra = 4;
  if (touchScreen === true) {
    extra = 16;
  }

  if (adventDay > 0 && dist(mouseX, mouseY, x, y) < size / 2 + extra) {
    musicOn = !musicOn;
    return true;
  }

  return false;
}

// Location Services
function startLocation() {
  // No Location Services (Old Browser)
  if (navigator.geolocation === undefined) {
    placeName = demoPlaces[placeIndex].name + " (location off)";
    return;
  }

  watchingLocation = true;
  if (locationFound === false) {
    placeName = demoPlaces[placeIndex].name + " (finding you...)";
  }

  // Updates When the Device Moves (a Spot From the Last 10 Minutes Is Fine)
  locationWatch = navigator.geolocation.watchPosition(movedLocation, locationFailed, { timeout: 10000, maximumAge: 10 * 60 * 1000 });
}

// Back in the App: Look Again (Phones Pause Location in the Background)
function refreshLocation() {
  if (document.visibilityState !== "visible" || navigator.geolocation === undefined) {
    return;
  }

  navigator.geolocation.clearWatch(locationWatch);
  startLocation();
}

function movedLocation(position) {
  locationFound = true;

  // Rounded for Privacy
  let newLatitude = round(position.coords.latitude, 2);
  let newLongitude = round(position.coords.longitude, 2);

  // Same Spot: Keep the Town Already Found
  if (newLatitude === latitude && newLongitude === longitude) {
    placeName = townName;
    return;
  }

  townName = "Your location";
  changeLocation(newLatitude, newLongitude, townName);
  getTownName();
}

// Town Name for Your Location (BigDataCloud's Free Lookup for Browser Locations)
async function getTownName() {
  // Remember Which Place This Request Is For
  let askedLatitude = latitude;
  let askedLongitude = longitude;

  let url =
    "https://api.bigdatacloud.net/data/reverse-geocode-client" +
    "?latitude=" + latitude +
    "&longitude=" + longitude +
    "&localityLanguage=en";

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Moved While Waiting? Ignore This Old Answer
    if (askedLatitude !== latitude || askedLongitude !== longitude) {
      return;
    }

    // City (or the Nearest Area Outside a City)
    let town = data.city;
    if (town === "" || town === undefined) {
      town = data.locality;
    }

    if (town === "" || town === undefined) {
      return;
    }

    // US: "Nashville, TN" · Everywhere Else: "Tokyo, JP"
    let region = data.countryCode;
    if (data.countryCode === "US") {
      region = data.principalSubdivisionCode.replace("US-", "");
    }

    townName = town + ", " + region;
    placeName = townName;
  } catch (error) {
    console.error(error);
  }
}

function locationFailed(error) {
  // Keep a Location Already Found
  if (locationFound === true) {
    return;
  }

  navigator.geolocation.clearWatch(locationWatch);

  // Blocked: Stop (a Click Asks Again)
  if (error.code === error.PERMISSION_DENIED) {
    watchingLocation = false;
    placeName = demoPlaces[placeIndex].name + " (location blocked)";
    return;
  }

  // Too Slow (Common on Phones): Try Again in 5 Seconds
  setTimeout(startLocation, 5000);
}

function changeLocation(newLatitude, newLongitude, newName) {
  placeName = newName;

  // Only Refetch When the Location Changes
  if (newLatitude !== latitude || newLongitude !== longitude) {
    latitude = newLatitude;
    longitude = newLongitude;

    // Clear the Old Weather
    weatherText = "Loading weather...";
    temperature = undefined;

    getWeather();
  }
}

// Weather API
async function getWeather() {
  // Remember This Request's Place
  let askedLatitude = latitude;
  let askedLongitude = longitude;

  // Open-Meteo NOAA GFS API
  let url =
    "https://api.open-meteo.com/v1/gfs" +
    "?latitude=" + latitude +
    "&longitude=" + longitude +
    "&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,snow_depth" +
    "&daily=sunrise,sunset" +
    "&temperature_unit=fahrenheit" +
    "&wind_speed_unit=mph" +
    "&timezone=auto" +
    "&past_days=1" +
    "&forecast_days=2";

  try {
    // Request data
    const response = await fetch(url);

    // Convert the response to JSON
    const data = await response.json();

    console.log(data);

    // Ignore Answers for an Old Location
    if (askedLatitude !== latitude || askedLongitude !== longitude) {
      return;
    }

    // Parse current weather data
    weatherCode = data.current.weather_code;
    temperature = data.current.temperature_2m;
    windSpeed = data.current.wind_speed_10m;
    cloudCover = data.current.cloud_cover;
    snowDepth = data.current.snow_depth;

    // Sunrise + Sunset (Location's Time)
    utcOffset = data.utc_offset_seconds;
    sunrises = [];
    sunsets = [];

    for (let i = 0; i < data.daily.sunrise.length; i++) {
      sunrises.push(Date.parse(data.daily.sunrise[i] + "Z"));
      sunsets.push(Date.parse(data.daily.sunset[i] + "Z"));
    }

    // Convert the numeric code into text
    weatherText = interpretWeatherCode(weatherCode);
  } catch (error) {
    weatherText = "Could not load weather data.";
    temperature = undefined;
    console.error(error);
  }
}

// Sun + Moon Clock
function updateSkyClock() {
  // The Location's Time Now
  let now = Date.now() + utcOffset * 1000;

  if (sunrises.length === 0) {
    // No Data Yet: Guess 6 AM to 6 PM
    let hours = hour() + minute() / 60;
    sunTime = (hours - 6) / 12;
    moonTime = ((hours + 6) % 24) / 12;
  } else {
    // Sun: Closest Day
    sunTime = 99;
    for (let i = 0; i < sunrises.length; i++) {
      let t = (now - sunrises[i]) / (sunsets[i] - sunrises[i]);

      if (abs(t - 0.5) < abs(sunTime - 0.5)) {
        sunTime = t;
      }
    }

    // Moon: Sunset to Next Sunrise
    moonTime = 99;
    for (let i = 0; i < sunsets.length - 1; i++) {
      let t = (now - sunsets[i]) / (sunrises[i + 1] - sunsets[i]);

      if (abs(t - 0.5) < abs(moonTime - 0.5)) {
        moonTime = t;
      }
    }
  }

  // Daylight Fades at Dawn + Dusk
  daylight = min(map(sunTime, -0.04, 0.04, 0, 1, true), map(sunTime, 0.96, 1.04, 1, 0, true));
}

// Path Across the Sky
function skyPosition(t) {
  let groundY = height - 60;
  let highest = max(95, height * 0.2);

  let x = lerp(50, width - 50, t);
  let y = groundY - sin(t * PI) * (groundY - highest);

  return createVector(x, y);
}

// The Location's Time,"3:45 PM"
function localTimeText() {
  let local = new Date(Date.now() + utcOffset * 1000);

  return local.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
}

function interpretWeatherCode(code) {
  const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",

    45: "Fog",
    48: "Rime fog",

    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",

    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",

    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",

    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",

    85: "Slight snow showers",
    86: "Heavy snow showers",

    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    97: "Heavy thunderstorm",
    99: "Thunderstorm with heavy hail"
  };

  return weatherCodes[code] || "Unknown weather";
}

// Weather Code Ranges
function setWeatherGoals(weatherNumber) {
  rainGoal = 0;
  snowGoal = 0;
  fogGoal = 0;
  stormGoal = 0;

  if (weatherNumber === 45 || weatherNumber === 48) {
    // Fog
    fogGoal = 1;
  } else if (weatherNumber >= 51 && weatherNumber <= 57) {
    // Drizzle
    rainGoal = 0.3;
  } else if (weatherNumber >= 61 && weatherNumber <= 67) {
    // Rain
    rainGoal = 0.7;
  } else if (weatherNumber >= 71 && weatherNumber <= 77) {
    // Snow
    snowGoal = 0.7;
  } else if (weatherNumber >= 80 && weatherNumber <= 82) {
    // Rain Showers
    rainGoal = 0.6;
  } else if (weatherNumber === 85 || weatherNumber === 86) {
    // Snow Showers
    snowGoal = 0.8;
  } else if (weatherNumber >= 95) {
    // Thunderstorm
    rainGoal = 1;
    stormGoal = 1;
  }

  // Heavy Rain + Heavy Snow
  if (weatherNumber === 65 || weatherNumber === 67 || weatherNumber === 82) {
    rainGoal = 1;
  }

  if (weatherNumber === 75 || weatherNumber === 86) {
    snowGoal = 1;
  }
}

function updateWeather() {
  // Live or Demo
  let weatherNumber = weatherCode;
  let clouds = cloudCover;
  let mph = windSpeed;
  let groundSnowGoal = map(snowDepth, 0, 0.1, 0, 1, true);

  if (demoIndex >= 0) {
    weatherNumber = demoWeather[demoIndex].code;
    clouds = demoWeather[demoIndex].clouds;
    mph = demoWeather[demoIndex].mph;
    groundSnowGoal = 0;
  }

  setWeatherGoals(weatherNumber);

  // Falling Snow Piles Up
  groundSnowGoal = max(groundSnowGoal, snowGoal);

  // Night Follows the Sun Clock
  let nightGoal = 1 - daylight;
  if (flipNight === true) {
    nightGoal = 1 - nightGoal;
  }

  // Weather Changes Slowly
  let speed = 0.02;

  windAmount = lerp(windAmount, map(mph, 0, 30, 0, 1, true), speed);
  cloudAmount = lerp(cloudAmount, clouds / 100, speed);
  rainAmount = lerp(rainAmount, rainGoal, speed);
  snowfall = lerp(snowfall, snowGoal, speed);
  fogAmount = lerp(fogAmount, fogGoal, speed);
  stormAmount = lerp(stormAmount, stormGoal, speed);
  nightAmount = lerp(nightAmount, nightGoal, speed);
  snowAmount = lerp(snowAmount, groundSnowGoal, speed * 0.4);

  sunAmount = (1 - cloudAmount) * (1 - nightAmount);

  // Tree Blows in Wind
  wind = sin(frameCount * 0.02) * (0.2 + windAmount * 2);
}

// Calendar
function updateCalendar() {
  // Hold Arrow Keys to Move Through the Year
  if (inEditor === true && frameCount % 4 === 0) {
    if (keyIsDown(RIGHT_ARROW)) {
      dayOffset++;
    } else if (keyIsDown(LEFT_ARROW)) {
      dayOffset--;
    }
  }

  calendarDate = dateFromToday(dayOffset);
  holiday = findHoliday(calendarDate);

  // Day of the Year
  let thisYear = calendarDate.getFullYear();
  let thisDate = Date.UTC(thisYear, calendarDate.getMonth(), calendarDate.getDate());
  let dayOfYear = (thisDate - Date.UTC(thisYear, 0, 0)) / 86400000;

  isWinter = false;
  isSpring = false;
  isSummer = false;
  isFall = false;

  // Season Progress
  if (dayOfYear >= winterStart) {
    isWinter = true;
    seasonProgress = (dayOfYear - winterStart) / 89;
  } else if (dayOfYear < springStart) {
    isWinter = true;
    seasonProgress = (dayOfYear + 365 - winterStart) / 89;
  } else if (dayOfYear < summerStart) {
    isSpring = true;
    seasonProgress = (dayOfYear - springStart) / (summerStart - springStart);
  } else if (dayOfYear < fallStart) {
    isSummer = true;
    seasonProgress = (dayOfYear - summerStart) / (fallStart - summerStart);
  } else {
    isFall = true;
    seasonProgress = (dayOfYear - fallStart) / (winterStart - fallStart);
  }

  // Southern Hemisphere Seasons Are Flipped
  if (latitude < 0) {
    let wasWinter = isWinter;
    let wasSpring = isSpring;

    isWinter = isSummer;
    isSummer = wasWinter;
    isSpring = isFall;
    isFall = wasSpring;
  }
}

function dateFromToday(days) {
  let date = new Date();
  date.setDate(date.getDate() + days);

  return date;
}

function findHoliday(date) {
  let thisMonth = date.getMonth() + 1;
  let thisDay = date.getDate();

  for (let event of holidays) {
    // Moving Holidays (Easter, Thanksgiving)
    if (event.check !== undefined) {
      if (event.check(date) === true) {
        return event;
      }
    } else if (thisMonth === event.month && thisDay >= event.start && thisDay <= event.end) {
      return event;
    }
  }

  return null;
}

function jumpToNextHoliday() {
  // Today's Holiday
  let current = holidayKey(dateFromToday(dayOffset));

  for (let i = 1; i <= 366; i++) {
    let event = holidayKey(dateFromToday(dayOffset + i));

    if (event !== "" && event !== current) {
      dayOffset += i;
      return;
    }
  }
}

function setWinter() {
  seasonSky = winterSky;
  groundColor = dirtColor;
}

function setSpring() {
  // Tree Blooms
  leafAmount = map(seasonProgress, 0.1, 0.5, 0, 0.4, true);
  blossomAmount = map(seasonProgress, 0.15, 0.45, 0, 1, true);

  seasonSky = lerpColor(winterSky, springSky, map(seasonProgress, 0, 0.2, 0, 1, true));
  groundColor = lerpColor(dirtColor, springGrass, map(seasonProgress, 0.05, 0.25, 0, 1, true));
}

function setSummer() {
  // Leaves Fill Out
  leafAmount = map(seasonProgress, 0, 0.3, 0.4, 1, true);
  blossomAmount = map(seasonProgress, 0, 0.15, 1, 0, true);

  seasonSky = lerpColor(springSky, summerSky, map(seasonProgress, 0, 0.2, 0, 1, true));
  groundColor = lerpColor(springGrass, summerGrass, map(seasonProgress, 0, 0.2, 0, 1, true));
}

function setFall() {
  // Leaves Turn + Fall
  leafAmount = 1;
  turnAmount = map(seasonProgress, 0, 0.4, 0, 1, true);
  dropAmount = map(seasonProgress, 0.65, 1, 0, 1, true);

  seasonSky = lerpColor(summerSky, fallSky, turnAmount);

  let ground = lerpColor(summerGrass, fallGrass, turnAmount);
  groundColor = lerpColor(ground, dirtColor, dropAmount);
}

function drawScene() {
  // Sky
  let sky = lerpColor(seasonSky, stormSky, max(rainAmount, cloudAmount * 0.5));
  background(lerpColor(sky, nightSky, nightAmount * 0.9));

  drawStars();

  // Advent Decorations
  if (adventDay >= 21) {
    drawAurora();
  }

  drawSun();
  drawClouds();

  // Ground
  noStroke();
  fill(groundColor);
  rect(0, height - 60, width, 60);

  drawFence();
  drawFenceDecorations();

  // Fence Post Calendar
  if (holidayActive() === true) {
    drawDayPosts();
  }

  drawTreeBase();
  drawGroundSnow();
  drawSnowman();
  drawPresents();

  drawPetals();
  drawFallingLeaves();
  drawRain();
  drawSnow();

  drawDarkness();
  drawMoon();

  // Lights + Ornaments on Every Branch Tip
  drawHolidayTree();

  if (holiday !== null) {
    holiday.draw();
  }

  drawLightning();
}

// Try a Font Up to 3 Times (Slow Phones Sometimes Miss the First)
async function loadFontTries(url) {
  for (let tries = 1; tries <= 3; tries++) {
    try {
      return await loadFont(url);
    } catch (error) {
      console.log("Font try " + tries + " did not load:", error);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  return undefined;
}

// Load the Title Fonts
async function loadFonts() {
  scriptFont = await loadFontTries(scriptFontURL);

  // Load Today's Holiday Font
  let todayTheme = themeFor(new Date());
  if (todayTheme !== null) {
    await loadThemeFont(todayTheme);
  }

  // Start the Welcome Once Fonts Load
  if (introStart < 0) {
    introStart = millis();
  }
}

// Which Holiday a Date Is
function themeFor(date) {
  let monthNumber = date.getMonth() + 1;
  let dayNumber = date.getDate();
  let name = "";

  if ((monthNumber === 1 && dayNumber === 1) || (monthNumber === 12 && dayNumber === 31)) {
    name = "New Year's";
  } else if (monthNumber === 2 && dayNumber === 14) {
    name = "Valentine's Day";
  } else if (isEaster(date) === true) {
    name = "Easter";
  } else if (monthNumber === 7 && dayNumber === 4) {
    name = "Fourth of July";
  } else if (monthNumber === 10 && dayNumber === 31) {
    name = "Halloween";
  } else if (isThanksgiving(date) === true) {
    name = "Thanksgiving";
  } else if (monthNumber === 12 && (dayNumber === 24 || dayNumber === 25)) {
    name = "Christmas";
  }

  for (let theme of holidayThemes) {
    if (theme.name === name) {
      return theme;
    }
  }

  return null;
}

// Thanksgiving: 4th Thursday of November
function isThanksgiving(date) {
  return date.getMonth() === 10 && date.getDay() === 4 && date.getDate() >= 22 && date.getDate() <= 28;
}

// Easter Date (Standard Calendar Math)
function isEaster(date) {
  let year4 = date.getFullYear();
  let a = year4 % 19;
  let b = floor(year4 / 100);
  let c = year4 % 100;
  let d = floor(b / 4);
  let e = b % 4;
  let f = floor((b + 8) / 25);
  let g = floor((b - f + 1) / 3);
  let h = (19 * a + b - d - g + 15) % 30;
  let i = floor(c / 4);
  let k = c % 4;
  let l = (32 + 2 * e + 2 * i - h - k) % 7;
  let m = floor((a + 11 * h + 22 * l) / 451);

  let easterMonth = floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
  let easterDay = ((h + l - 7 * m + 114) % 31) + 1;

  return date.getMonth() + 1 === easterMonth && date.getDate() === easterDay;
}

// Load a Holiday's Font
async function loadThemeFont(theme) {
  theme.loading = true;

  let url = "https://cdn.jsdelivr.net/npm/@fontsource/" + theme.font + "@5.3.0/files/" + theme.font + "-latin-" + theme.weight + "-normal.woff";

  theme.loaded = await loadFontTries(url);
}

// Holiday Style (null = Normal Day)
function activeTheme() {
  let theme = themeFor(calendarDate);

  if (theme === null) {
    return null;
  }

  if (theme.loaded === undefined) {
    if (theme.loading !== true) {
      loadThemeFont(theme);
    }

    return null;
  }

  return theme;
}

// Titles
function drawTitle(words, x, y, size, alpha255) {
  let theme = activeTheme();

  if (theme !== null) {
    push();
    textFont(theme.loaded);
    textSize(size * theme.scale);
    strokeJoin(ROUND);

    // Outline First, Then Color
    noFill();
    stroke(theme.outline[0], theme.outline[1], theme.outline[2], alpha255);
    strokeWeight(size * 0.12);
    text(words, x, y);

    noStroke();
    fill(theme.fill[0], theme.fill[1], theme.fill[2], alpha255);
    text(words, x, y);
    pop();
  } else {
    drawScript(words, x, y, size, color(255, alpha255));
  }
}

function titleWidth(words, size) {
  let theme = activeTheme();

  if (theme !== null) {
    push();
    textFont(theme.loaded);
    textSize(size * theme.scale);
    let w = textWidth(words);
    pop();

    return w;
  }

  return scriptWidth(words, size);
}

// Holiday Icons
function drawHolidayIcon(icon, x, y) {
  push();
  translate(x, y);
  noStroke();

  if (icon === "holly") {
    pop();
    drawHolly(x, y);
    return;
  } else if (icon === "pumpkin") {
    pop();
    drawPumpkin(x, y + 4, 0.5);
    return;
  } else if (icon === "heart") {
    fill(235, 80, 140);
    circle(-5, -3, 12);
    circle(5, -3, 12);
    triangle(-11, -1, 11, -1, 0, 11);
  } else if (icon === "egg") {
    fill(255, 230, 140);
    ellipse(0, 0, 18, 24);
    fill(175, 145, 230);
    rect(-9, -2, 18, 5);
  } else if (icon === "star" || icon === "sparkle") {
    // Blue Star for the Fourth, Gold Sparkle for New Year's
    let points = 5;
    let inner = 5;
    fill(50, 80, 170);

    if (icon === "sparkle") {
      points = 4;
      inner = 3;
      fill(250, 210, 110);
    }

    beginShape();
    for (let i = 0; i < points * 2; i++) {
      let r = 12;
      if (i % 2 === 1) {
        r = inner;
      }

      let a = -HALF_PI + i * PI / points;
      vertex(cos(a) * r, sin(a) * r);
    }
    endShape(CLOSE);
  } else if (icon === "leaf") {
    fill(205, 95, 30);
    rotate(-0.6);
    ellipse(0, 0, 12, 22);
    stroke(120, 60, 20);
    strokeWeight(1.5);
    line(0, -10, 0, 14);
  }

  pop();
}

// Is It a Holiday? (H Key)
function holidayKey(date) {
  let event = findHoliday(date);
  if (event !== null) {
    return event.name;
  }

  let theme = themeFor(date);
  if (theme !== null) {
    return theme.name;
  }

  return "";
}

// Holly Sprig
function drawHolly(x, y) {
  push();
  translate(x, y);
  noStroke();

  fill(40, 140, 70);
  push();
  rotate(-0.5);
  ellipse(-9, 0, 22, 10);
  pop();
  push();
  rotate(0.5);
  ellipse(9, 0, 22, 10);
  pop();

  fill(215, 35, 45);
  circle(-3, 2, 7);
  circle(3, 2, 7);
  circle(0, -3, 7);
  pop();
}

// Countdown Line for December
function countdownText() {
  let daysLeft = 25 - calendarDate.getDate();

  if (daysLeft > 1) {
    return "🎄 " + daysLeft + " days until Christmas";
  } else if (daysLeft === 1) {
    return "🎄 Christmas is tomorrow!";
  } else if (daysLeft === 0) {
    return "🎄 Merry Christmas!";
  }

  return "🎄 Happy holidays!";
}

// Script Titles
function drawScript(words, x, y, size, c) {
  push();

  if (scriptFont !== undefined) {
    textFont(scriptFont);
    textSize(size);
    stroke(c);
    strokeWeight(size * 0.04);
    strokeJoin(ROUND);
  } else {
    // Font Not Loaded: System Font
    textSize(size * 0.7);
    textStyle(BOLD);
    noStroke();
  }

  fill(c);
  text(words, x, y);
  pop();
}

function scriptWidth(words, size) {
  push();

  if (scriptFont !== undefined) {
    textFont(scriptFont);
    textSize(size);
  } else {
    textSize(size * 0.7);
    textStyle(BOLD);
  }

  let w = textWidth(words);
  pop();

  return w;
}

// Greeting From the Location's Clock
function greetingText() {
  let localHour = new Date(Date.now() + utcOffset * 1000).getUTCHours();

  if (localHour >= 5 && localHour < 12) {
    return "Good morning";
  } else if (localHour >= 12 && localHour < 17) {
    return "Good afternoon";
  } else if (localHour >= 17 && localHour < 21) {
    return "Good evening";
  }

  return "Good night";
}

function introDone() {
  return introStart >= 0 && millis() - introStart > introLength;
}

// Skip the Welcome
function skipIntro() {
  if (introStart >= 0 && millis() - introStart < introLength - introFade) {
    introStart = millis() - (introLength - introFade);
  }
}

// Welcome Screen
function drawIntro() {
  // Wait for the Font
  if (introStart < 0) {
    if (millis() > 2000) {
      introStart = millis();
    } else {
      background(14, 17, 24);
      return;
    }
  }

  let t = millis() - introStart;
  if (t > introLength) {
    return;
  }

  // Fade Out
  let screenAlpha = map(t, introLength - introFade, introLength, 255, 0, true);
  let rise = map(t, introLength - introFade, introLength, 0, -24, true);

  push();
  noStroke();
  fill(14, 17, 24, screenAlpha);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);

  // Greeting Size Fits the Screen
  let greeting = greetingText();
  let size = min(84, 84 * (width - 60) / titleWidth(greeting, 84));
  let greetingY = height * 0.47 + rise;

  // Greeting
  drawTitle(greeting, width / 2, greetingY, size, screenAlpha);

  // Write the Greeting Left to Right
  let writing = map(t, 600, 2200, 0, 1, true);
  writing = 1 - pow(1 - writing, 2);

  if (writing < 1) {
    let w = titleWidth(greeting, size);
    let revealX = width / 2 - w / 2 - 10 + (w + 20) * writing;

    fill(14, 17, 24);
    rect(revealX, greetingY - size, width - revealX, size * 2);
  }

  // Date Fades In (Drawn Last)
  let dateText = calendarDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  let dateAlpha = map(t, 0, 600, 0, 1, true) * screenAlpha;
  let dateSize = min(40, size * 0.5);
  drawTitle(dateText, width / 2, greetingY - size * 1.05, dateSize, dateAlpha);

  pop();
}

// Spot Beside the Info Card
function besideInfoCard(w, h) {
  let x = (infoRight + width) / 2;
  let y = max(150, height * 0.22);

  if (x + w / 2 > width - 10 || x - w / 2 < infoRight + 10) {
    x = width / 2;
    y = infoBottom + 16 + h / 2;
  }

  return createVector(x, y);
}

function drawInfo() {
  // Title: The Full Date
  let title = calendarDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  // Label: Holiday Name
  let subtitle = holidayKey(calendarDate);

  // Place: Just the Name
  let placeText = placeName;

  // Time + Weather
  let weatherLine = localTimeText() + " · " + weatherText;
  if (demoIndex >= 0) {
    weatherLine = localTimeText() + " · Demo weather: " + interpretWeatherCode(demoWeather[demoIndex].code);
  } else if (temperature !== undefined) {
    weatherLine = localTimeText() + " · " + round(temperature) + "°F · " + weatherText + " · Wind " + round(windSpeed) + " mph";
  }

  // Body Lines
  let lines = [placeText, weatherLine];

  if (adventDay > 0) {
    lines.push(countdownText());

    let nowPlaying = nowPlayingText();
    if (musicOn === true && nowPlaying !== "") {
      lines.push("♪ " + nowPlaying);
    }
  }

  // Apple-Style Label: Small Capitals
  subtitle = subtitle.toUpperCase();

  push();
  textAlign(LEFT, TOP);

  // Big Date Title
  let titleSize = 38;

  // Card Fits the Longest Line
  let panelWidth = titleWidth(title, titleSize);

  // Where Everything Under the Title Starts
  let belowTitle = 66;

  // Holidays: Room for the Icon + Font
  let theme = activeTheme();
  if (theme !== null) {
    panelWidth += 50;
    belowTitle = 78;
  }

  textSize(11);
  textStyle(BOLD);
  panelWidth = max(panelWidth, textWidth(subtitle));

  // Body Text (Georgia)
  textFont("Georgia");
  textSize(13);
  textStyle(NORMAL);
  for (let row of lines) {
    panelWidth = max(panelWidth, textWidth(row));
  }
  textFont("system-ui");

  panelWidth += 36;

  // No Label: Move Up
  let labelSpace = 20;
  if (subtitle === "") {
    labelSpace = 0;
  }

  let panelHeight = belowTitle + 6 + labelSpace + lines.length * 19;

  // Remember Where the Card Ends
  infoRight = 10 + panelWidth;
  infoBottom = 10 + panelHeight;

  // Card
  noStroke();
  fill(28, 28, 32, 150);
  rect(10, 10, panelWidth, panelHeight, 16);

  // Title
  drawTitle(title, 28, 25, titleSize, 255);

  if (theme !== null) {
    drawHolidayIcon(theme.icon, 10 + panelWidth - 32, 42);
  }

  // Label
  fill(174, 174, 178);
  textSize(11);
  textStyle(BOLD);
  text(subtitle, 28, belowTitle);

  // Thin Divider
  stroke(255, 35);
  strokeWeight(1);
  line(28, belowTitle + labelSpace, panelWidth - 8, belowTitle + labelSpace);

  // Body (Georgia)
  noStroke();
  textFont("Georgia");
  textSize(13);
  textStyle(NORMAL);
  for (let i = 0; i < lines.length; i++) {
    fill(245);
    if (i > 0) {
      fill(225);
    }

    text(lines[i], 28, belowTitle + 10 + labelSpace + i * 19);
  }

  // Controls Font
  textFont("system-ui");

  // Controls + Music Button
  controlsShowing = false;

  if (uiVisible() === true) {
    let controls = "Arrows: Date · H: Holiday · W: Weather · N: Night · L: Place · T: Today";

    if (adventDay > 0) {
      controls += " · S: Music";
    }

    // Website: No Key Commands
    if (inEditor === false) {
      controls = "";
    }

    if (started === false) {
      controls = "Click anywhere to begin in full screen";
    }

    // Phones: No Text at the Bottom
    if (touchScreen === true) {
      controls = "";
    }

    // Controls Bar
    if (controls !== "") {
      controlsShowing = true;
      noStroke();
      fill(28, 28, 32, 205);
      rect(0, height - 24, width, 24);

      fill(225);
      textSize(12);
      textStyle(NORMAL);
      textAlign(CENTER, CENTER);
      text(controls, width / 2, height - 12);
    }
  }

  if (musicButtonShowing() === true) {
    drawMusicButton();
  }

  pop();
}

function generate() {
  let next = "";

  for (let c of sentence) {
    if (c === "X") {
      next += "F[+X][-X]FX";
    } else if (c === "F") {
      next += "FF";
    } else {
      next += c;
    }
  }

  sentence = next;
}

function drawTreeBase() {
  randomSeed(12);
  leafIndex = 0;
  lightSpots = [];

  push();
  translate(width / 2, height - 60);

  stroke(85, 75, 60);
  strokeCap(ROUND);

  // Tree sways in wind
  for (let i = 0; i < 8; i++) {
    strokeWeight(11 - i * 0.6);

    let trunkBend = sin(i * 0.8) * 3;
    let windBend = wind * 0.15;

    rotate(radians(trunkBend + windBend));

    line(0, 0, 0, -8);
    translate(0, -8);
  }

  drawLimb(-55, 0.85);
  drawLimb(-30, 1.05);
  drawLimb(-8, 1.25);
  drawLimb(22, 1.1);
  drawLimb(50, 0.9);

  pop();
}

function drawLimb(direction, size) {
  push();
  rotate(radians(direction));

  let branchLevel = 0;

  for (let c of sentence) {
    if (c === "F") {
      let branchLength = len * size;
      let branchWeight;
      let windBend;

      if (branchLevel === 0) {
        // Main limbs move a little.
        branchWeight = 4;
        windBend = wind * 0.12;

      } else if (branchLevel === 1) {
        branchWeight = 2;
        branchLength *= 0.75;
        windBend = wind * 0.3;

      } else {
        // Thin twigs bend more in the wind
        branchWeight = 0.8;
        branchLength *= 0.55;
        windBend = wind * 0.6;
      }

      rotate(radians(random(-4, 4) + windBend));

      strokeWeight(branchWeight);
      line(0, 0, 0, -branchLength);

      // Branch Snow
      drawBranchSnow(branchLength, branchWeight);

      translate(0, -branchLength);

    } else if (c === "+") {
      rotate(angle);

    } else if (c === "-") {
      rotate(-angle);

    } else if (c === "[") {
      push();
      branchLevel++;

    } else if (c === "]") {
      pop();
      branchLevel--;

    } else if (c === "X") {
      // Leaf at Branch Tip
      drawLeaf(leaves[leafIndex]);
      leafIndex++;
    }
  }

  pop();
}

function makeLeaf() {
  let leaf = {
    growWait: random(0, 0.5),
    turnWait: random(0, 0.7),
    dropWait: random(0, 1),
    tilt: random(-50, 50),
    hasBlossom: random() < 0.35,
    fallColor: random(fallColors),
    lightColor: random(lightColors),
    twinkle: random(TWO_PI),

    // Advent Light + Ornament
    lightOrder: random(),
    hasDecoration: random() < 0.2,
    decoration: random(["red", "flake", "gold", "candy", "blue", "silver", "bell"]),
  };

  return leaf;
}

function drawLeaf(leaf) {
  // Remember Every Branch Tip
  let m = drawingContext.getTransform();

  lightSpots.push({
    x: m.e / pixelDensity(),
    y: m.f / pixelDensity(),
    lightColor: leaf.lightColor,
    twinkle: leaf.twinkle,
    leaf: leaf,
  });

  // Fallen Leaf
  if (dropAmount > leaf.dropWait) {
    return;
  }

  // Leaves Grow, Turn + Bloom at Different Times
  let size = map(leafAmount, leaf.growWait, leaf.growWait + 0.5, 0, 1, true);
  let turn = map(turnAmount, leaf.turnWait, leaf.turnWait + 0.3, 0, 1, true);
  let bloom = map(blossomAmount, leaf.growWait, leaf.growWait + 0.5, 0, 1, true);

  // Leaf Color
  let currentColor = lerpColor(budColor, leafColor, size);
  currentColor = lerpColor(currentColor, leaf.fallColor, turn);

  push();
  noStroke();

  // Leaf
  if (size > 0) {
    rotate(radians(leaf.tilt));
    fill(currentColor);
    ellipse(0, -size * 6, size * 8, size * 12);
  }

  // Blossom
  if (leaf.hasBlossom === true && bloom > 0) {
    fill(blossomColor);
    circle(0, 0, bloom * 9);

    fill(255, 230, 120);
    circle(0, 0, bloom * 3);
  }

  pop();
}

function drawBranchSnow(branchLength, branchWeight) {
  // Branch Angle on Screen
  let m = drawingContext.getTransform();
  let screenAngle = atan2(m.b, m.a);

  // Flat Branches Hold More Snow
  let flatness = abs(sin(screenAngle));
  let snowDepth = snowAmount * flatness * (branchWeight + 1.5);

  if (snowDepth < 0.3) {
    return;
  }

  // Top Side of Branch
  let upSide;
  if (sin(screenAngle) < 0) {
    upSide = 1;
  } else {
    upSide = -1;
  }

  let offset = upSide * (branchWeight + snowDepth) * 0.4;

  // Snow
  push();
  stroke(250, 252, 255);
  strokeWeight(snowDepth);
  line(offset, 0, offset, -branchLength);
  pop();
}

function drawGroundSnow() {
  push();
  noStroke();

  // Snow Covers Ground
  let coverage = min(snowAmount * 3, 1);
  fill(245, 248, 250, coverage * 255);

  // Snow Drift
  let driftHeight = snowAmount * 18;

  beginShape();
  vertex(0, height);

  for (let x = 0; x <= width; x += 10) {
    let bump = noise(x * 0.01) * driftHeight;
    vertex(x, height - 60 - bump);
  }

  vertex(width, height);
  endShape(CLOSE);

  pop();
}

function makeParticle(x, y) {
  let particle = {
    position: createVector(x, y),
    velocity: createVector(0, 0),
    fallColor: random(fallColors),
  };

  return particle;
}

// Motion Vectors
function moveParticle(particle, gravityStrength, windStrength, dragStrength) {
  // Gravity + Wind
  let gravity = createVector(0, gravityStrength);
  let windForce = createVector(wind * windStrength, 0);

  // Drag (opposite of velocity)
  let drag = particle.velocity.copy();
  drag.mult(-dragStrength);

  // Acceleration = Gravity + Wind + Drag
  let acceleration = createVector(0, 0);
  acceleration.add(gravity);
  acceleration.add(windForce);
  acceleration.add(drag);

  particle.velocity.add(acceleration);
  particle.position.add(particle.velocity);

  // Wrap Around Sides
  if (particle.position.x > width) {
    particle.position.x = 0;
  } else if (particle.position.x < 0) {
    particle.position.x = width;
  }
}

// Snow
function drawSnow() {
  push();

  noStroke();
  fill("white");

  // More Snow in Heavier Weather
  let flakeCount = floor(100 * snowfall);

  for (let i = 0; i < flakeCount; i++) {
    let flake = snowflakes[i];

    moveParticle(flake, 0.1, 0.05, 0.05);
    circle(flake.position.x, flake.position.y, 5);

    // Back to Top
    if (flake.position.y > height - 60) {
      flake.position.y = 0;
    }
  }

  pop();
}

function drawRain() {
  push();

  randomSeed(30);
  stroke(200, 210, 225, 180);
  strokeWeight(1.5);

  // More Rain in Heavier Weather
  let dropCount = floor(120 * rainAmount);

  for (let i = 0; i < dropCount; i++) {
    let rainX = random(width);
    let rainStart = random(height);
    let rainY = (rainStart + frameCount * 9) % height;

    // Slant With Wind
    line(rainX, rainY, rainX + wind * 3, rainY + 12);
  }

  pop();
}

function drawClouds() {
  push();

  randomSeed(40);
  noStroke();

  // Cloud Color
  let cloudColor = lerpColor(color(240, 242, 245), color(95, 100, 110), max(rainAmount, snowfall, cloudAmount * 0.6));
  cloudColor.setAlpha(min(cloudAmount * 3, 1) * 230);
  fill(cloudColor);

  // More Cloud Cover = More Clouds
  let cloudCount = ceil(cloudAmount * 6);

  for (let i = 0; i < cloudCount; i++) {
    let cloudStart = random(width + 200);
    let cloudY = random(30, 130);
    let cloudSize = random(80, 140);

    // Cloud Drift
    let cloudX = (cloudStart + frameCount * (0.2 + windAmount)) % (width + 200) - 100;

    // Puffy Cloud
    ellipse(cloudX, cloudY, cloudSize, cloudSize * 0.6);
    ellipse(cloudX - cloudSize * 0.4, cloudY + 10, cloudSize * 0.7, cloudSize * 0.45);
    ellipse(cloudX + cloudSize * 0.4, cloudY + 10, cloudSize * 0.7, cloudSize * 0.45);
  }

  pop();
}

function drawFallingLeaves() {
  push();

  noStroke();

  // Leaves Fall in Waves + When It's Windy
  let leafCount = sin(dropAmount * PI) * 40 * (0.3 + windAmount * 0.7);

  for (let i = 0; i < leafCount; i++) {
    let leaf = fallingLeaves[i];

    moveParticle(leaf, 0.05, 0.08, 0.04);

    // Flutter
    let flutter = sin(frameCount * 0.05 + i) * 15;

    fill(leaf.fallColor);
    ellipse(leaf.position.x + flutter, leaf.position.y, 6, 4);

    // Back to Tree
    if (leaf.position.y > height - 60) {
      leaf.position.y = 180;
    }
  }

  pop();
}

function drawPetals() {
  push();

  noStroke();
  fill(240, 150, 180);

  // More Petals When It's Windy
  let petalCount = 40 * blossomAmount * (0.3 + windAmount * 0.7);

  for (let i = 0; i < petalCount; i++) {
    let petal = petals[i];

    moveParticle(petal, 0.04, 0.1, 0.05);

    // Flutter
    let flutter = sin(frameCount * 0.07 + i) * 10;

    ellipse(petal.position.x + flutter, petal.position.y, 8, 5);

    // Back to Tree
    if (petal.position.y > height - 60) {
      petal.position.y = 200;
    }
  }

  pop();
}

function drawSun() {
  // Sun's Spot on Today's Path
  let t = sunTime;

  // N Key: Sun Takes the Moon's Path
  if (t < -0.1 || t > 1.1) {
    t = moonTime;
  }

  let sun = skyPosition(t);
  let sunX = sun.x;
  let sunY = sun.y;
  let sunSize = 80;

  push();

  noStroke();

  // Glow
  for (let i = 3; i > 0; i--) {
    fill(255, 230, 150, sunAmount * 40);
    circle(sunX, sunY, sunSize + i * 25);
  }

  // Sun
  fill(255, 240, 180, sunAmount * 255);
  circle(sunX, sunY, sunSize);

  pop();
}

function drawMoon() {
  push();

  noStroke();

  // Moon's Spot on Tonight's Path
  let t = moonTime;
  if (t < -0.1 || t > 1.1) {
    t = sunTime;
  }

  let moon = skyPosition(t);

  // Moon Fades (Clouds + Horizon)
  let moonAmount = nightAmount * (1 - cloudAmount);
  moonAmount *= map(moon.y, height - 130, height - 100, 1, 0, true);

  fill(240, 240, 220, moonAmount * 40);
  circle(moon.x, moon.y, 95);

  fill(245, 243, 225, moonAmount * 255);
  circle(moon.x, moon.y, 60);

  pop();
}

function drawStars() {
  push();

  randomSeed(50);
  noStroke();

  // Clouds Hide the Stars
  let starAmount = nightAmount * (1 - cloudAmount);

  for (let i = 0; i < 80; i++) {
    let twinkle = 180 + sin(frameCount * 0.05 + i) * 75;

    fill(255, twinkle * starAmount);
    circle(random(width), random(height - 180), random(1.5, 3.5));
  }

  pop();
}

function drawDarkness() {
  push();
  noStroke();

  // Night
  fill(10, 15, 40, nightAmount * 120);
  rect(0, 0, width, height);

  // Fog
  fill(215, 220, 225, fogAmount * (170 - nightAmount * 110));
  rect(0, 0, width, height);

  pop();
}

function drawLightning() {
  // Math.random: randomSeed() Repeats random()
  if (stormAmount > 0.5 && Math.random() < 0.004) {
    flash = 1;
  }

  if (flash > 0.02) {
    push();
    noStroke();
    fill(255, flash * 110);
    rect(0, 0, width, height);
    pop();

    flash *= 0.85;
  }
}

// Christmas
function drawSanta() {
  // Crosses the Sky, Then Comes Back Around
  let santaX = (frameCount * 1.6) % (width + 520) - 200;
  // Tall Screens: Fly Lower
  let santaY = max(155, height - 640) + sin(frameCount * 0.04) * 16;

  push();
  translate(santaX, santaY);
  rotate(radians(cos(frameCount * 0.04) * -4));

  // Reins
  stroke(90, 60, 35);
  strokeWeight(1.5);
  line(30, -12, 150, -14);

  // Reindeer
  for (let i = 0; i < 3; i++) {
    drawReindeer(68 + i * 46, sin(frameCount * 0.1 + i) * 3, i);
  }

  drawSleigh();

  pop();
}

function drawReindeer(x, y, number) {
  let gallop = sin(frameCount * 0.25 + number) * 5;

  push();
  translate(x, y);

  // Antlers
  stroke(120, 90, 60);
  strokeWeight(1.5);
  line(19, -19, 15, -29);
  line(17, -24, 12, -26);
  line(21, -19, 24, -29);
  line(22, -24, 27, -26);

  // Legs
  stroke(110, 75, 45);
  strokeWeight(2.5);
  line(-10, 5, -13 - gallop, 15);
  line(-5, 5, -2 + gallop, 15);
  line(6, 5, 3 - gallop, 15);
  line(11, 5, 14 + gallop, 15);

  // Neck
  strokeWeight(5);
  line(12, -2, 20, -14);

  // Body
  noStroke();
  fill(130, 90, 55);
  ellipse(0, 0, 32, 15);

  // Head
  ellipse(23, -16, 15, 9);

  // Nose (Red on the Lead Reindeer)
  if (number === 2) {
    fill(240, 40, 40, 70);
    circle(31, -16, 11);
    fill(240, 40, 40);
  } else {
    fill(50, 35, 25);
  }
  circle(31, -16, 5);

  pop();
}

function drawSleigh() {
  push();

  // Runner
  noFill();
  stroke(230, 190, 80);
  strokeWeight(3);
  line(-38, 20, 28, 20);
  arc(28, 12, 16, 16, -HALF_PI, HALF_PI);

  // Toy Sack
  noStroke();
  fill(125, 85, 50);
  circle(-28, -14, 30);
  fill(100, 65, 40);
  rect(-32, -33, 8, 7, 2);

  // Santa's Coat
  fill(200, 35, 40);
  ellipse(2, -16, 24, 30);

  // Face + Beard
  fill(245, 205, 175);
  circle(5, -36, 15);
  fill(250);
  ellipse(8, -29, 15, 13);

  // Hat
  fill(200, 35, 40);
  triangle(-3, -40, 13, -40, -8, -53);
  fill(250);
  rect(-4, -43, 18, 5, 2);
  circle(-8, -53, 7);

  // Sleigh Body
  fill(180, 30, 35);
  beginShape();
  vertex(-42, -6);
  vertex(-36, 14);
  vertex(22, 14);
  vertex(34, 0);
  vertex(24, -6);
  endShape(CLOSE);

  // Trim
  fill(230, 190, 80);
  rect(-40, -6, 64, 3);

  pop();
}

// Halloween
function drawHalloween() {
  drawPumpkin(width / 2 - 165, height - 74, 1);
  drawPumpkin(width / 2 - 118, height - 66, 0.7);
  drawPumpkin(width / 2 + 155, height - 70, 0.85);

  push();
  noStroke();
  fill(25, 20, 30);

  // Bats
  for (let i = 0; i < 4; i++) {
    let batX = (frameCount * (1 + i * 0.3) + i * 170) % (width + 40) - 20;
    let batY = 110 + i * 32 + sin(frameCount * 0.05 + i) * 15;
    let flap = sin(frameCount * 0.4 + i) * 8;

    circle(batX, batY, 8);
    triangle(batX, batY, batX - 17, batY - flap, batX - 6, batY + 4);
    triangle(batX, batY, batX + 17, batY - flap, batX + 6, batY + 4);
  }

  pop();
}

function drawPumpkin(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();

  // Pumpkin
  fill(215, 105, 25);
  ellipse(-14, 0, 26, 38);
  ellipse(14, 0, 26, 38);
  fill(235, 125, 35);
  ellipse(0, 0, 30, 42);

  // Stem
  fill(80, 110, 40);
  rect(-3, -27, 6, 9, 2);

  // Candle Glow
  fill(255, 220, 90, 205 + sin(frameCount * 0.2) * 50);
  triangle(-15, -5, -6, -5, -10, -14);
  triangle(6, -5, 15, -5, 10, -14);
  triangle(-3, 3, 3, 3, 0, -3);
  arc(0, 7, 26, 15, 0, PI);

  pop();
}

// New Year + Fourth of July
function drawFireworks() {
  push();
  strokeWeight(2.5);
  strokeCap(ROUND);

  for (let i = 0; i < 4; i++) {
    // Each Burst Lasts 90 Frames, Then Moves
    let burstFrame = frameCount + i * 23;
    let burstAge = burstFrame % 90;

    // Far-Apart Seeds
    randomSeed(floor(burstFrame / 90) * 4000 + i * 1000);

    let burstX = random(80, width - 80);
    let burstY = random(100, 260);
    let c = random(lightColors);

    // Sparks Slow Down as They Spread
    let reach = sqrt(burstAge) * 11;
    let sag = burstAge * burstAge * 0.005;

    stroke(c[0], c[1], c[2], map(burstAge, 0, 90, 255, 0));

    for (let j = 0; j < 22; j++) {
      let sparkAngle = (j / 22) * TWO_PI;
      let sparkX = cos(sparkAngle);
      let sparkY = sin(sparkAngle);

      // Streak Behind Each Spark
      line(burstX + sparkX * reach * 0.8, burstY + sparkY * reach * 0.8 + sag, burstX + sparkX * reach, burstY + sparkY * reach + sag);
    }
  }

  pop();
}

// New Year's
function drawNewYear() {
  drawFireworks();
  drawConfetti();

  if (calendarDate.getMonth() === 0) {
    drawBanner("Happy New Year");
  }
}

// Confetti
function drawConfetti() {
  push();
  noStroke();

  for (let i = 0; i < 70; i++) {
    let x = (i * 97.3) % width + sin(frameCount * 0.03 + i) * 18;
    let y = (frameCount * (0.8 + (i % 5) * 0.25) + i * 41) % (height + 20) - 10;
    let flutter = frameCount * 0.08 + i;

    let c = lightColors[i % lightColors.length];
    if (i % 3 === 0) {
      c = [245, 205, 90];
    } else if (i % 3 === 1) {
      c = [225, 230, 240];
    }

    push();
    translate(x, y);
    rotate(flutter);
    fill(c[0], c[1], c[2], 220);
    rect(-3, -1.5 * abs(cos(flutter)) - 0.5, 6, 3 * abs(cos(flutter)) + 1);
    pop();
  }

  pop();
}

// Valentine's Day
function drawValentines() {
  push();

  // Hearts on the Branches
  for (let spot of lightSpots) {
    let leaf = spot.leaf;

    if (leaf.hasDecoration === true) {
      stroke(200, 200, 200, 150);
      strokeWeight(0.6);
      line(spot.x, spot.y, spot.x, spot.y + 5);

      let swing = sin(frameCount * 0.04 + leaf.twinkle) * 0.2;

      if (leaf.lightOrder < 0.5) {
        drawHeart(spot.x, spot.y + 10, 10, color(215, 35, 65), swing);
      } else {
        drawHeart(spot.x, spot.y + 10, 10, color(245, 130, 170), swing);
      }
    }
  }

  // Floating Hearts
  for (let i = 0; i < 10; i++) {
    let rise = (frameCount * 0.6 + i * 53) % 360;
    let x = width / 2 + sin(i * 2.3) * min(260, width * 0.35) + sin(frameCount * 0.02 + i) * 14;
    let y = height - 130 - rise;
    let fadeAmount = map(rise, 0, 360, 230, 0);

    drawHeart(x, y, 10 + (i % 3) * 5, color(235, 80, 130, fadeAmount), sin(frameCount * 0.03 + i) * 0.2);
  }

  pop();
}

// Heart Shape
function drawHeart(x, y, size, c, tilt) {
  push();
  translate(x, y);
  rotate(tilt);
  noStroke();
  fill(c);
  circle(-size * 0.23, -size * 0.14, size * 0.55);
  circle(size * 0.23, -size * 0.14, size * 0.55);
  triangle(-size * 0.5, -size * 0.05, size * 0.5, -size * 0.05, 0, size * 0.5);
  pop();
}

// Easter
let eggColors = [[255, 190, 215], [175, 145, 230], [140, 205, 240], [255, 225, 120], [150, 215, 160]];

// Hidden Eggs (Distance From Trunk, Height, Tilt)
let hiddenEggs = [
  { x: -250, y: 14, tilt: -0.4 },
  { x: -200, y: 24, tilt: 0.3 },
  { x: -95, y: 10, tilt: 0.2 },
  { x: -40, y: 28, tilt: -0.3 },
  { x: 60, y: 16, tilt: 0.4 },
  { x: 130, y: 30, tilt: -0.2 },
  { x: 205, y: 12, tilt: 0.1 },
  { x: 265, y: 26, tilt: -0.4 },
];

function drawEaster() {
  let groundY = height - 60;
  let spread = min(1, (width - 60) / 560);

  push();

  // Eggs on the Tree
  for (let spot of lightSpots) {
    let leaf = spot.leaf;

    if (leaf.hasDecoration === true) {
      stroke(200, 200, 200, 150);
      strokeWeight(0.6);
      line(spot.x, spot.y, spot.x, spot.y + 5);

      let c = eggColors[floor(leaf.lightOrder * eggColors.length)];
      drawEgg(spot.x, spot.y + 11, 12, c, sin(frameCount * 0.04 + leaf.twinkle) * 0.2);
    }
  }

  // Eggs in the Grass
  for (let i = 0; i < hiddenEggs.length; i++) {
    let egg = hiddenEggs[i];
    drawEgg(width / 2 + egg.x * spread, groundY + egg.y, 16, eggColors[i % eggColors.length], egg.tilt);
  }

  pop();

  // Bunny Beside the Tree
  drawBunny(width / 2 - 150 * spread, groundY + 4);
}

// Painted Egg
function drawEgg(x, y, size, c, tilt) {
  push();
  translate(x, y);
  rotate(tilt);
  noStroke();

  fill(c[0], c[1], c[2]);
  ellipse(0, 0, size * 0.75, size);

  // Band Around the Middle
  fill(255, 255, 255, 190);
  rect(-size * 0.35, -size * 0.07, size * 0.7, size * 0.14);

  // Dots Above + Below
  fill(c[0] * 0.75, c[1] * 0.75, c[2] * 0.75);
  circle(-size * 0.13, -size * 0.25, size * 0.1);
  circle(size * 0.13, -size * 0.25, size * 0.1);
  circle(0, size * 0.25, size * 0.1);

  pop();
}

// Bunny
function drawBunny(x, y) {
  let hopTime = frameCount % 200;
  let hop = 0;
  if (hopTime < 24) {
    hop = sin(hopTime / 24 * PI) * 14;
  }

  push();
  translate(x, y - hop);
  noStroke();

  // Fluffy Tail
  fill(250);
  circle(-15, -12, 11);

  // Body + Back Foot
  fill(225, 215, 205);
  ellipse(0, -12, 32, 24);
  ellipse(4, -1, 18, 6);

  // Ears
  let twitch = 0;
  if (sin(frameCount * 0.02) > 0.8) {
    twitch = sin(frameCount * 0.3) * 0.12;
  }

  push();
  translate(12, -30);
  rotate(-0.25 + twitch);
  ellipse(-2, -10, 7, 20);
  fill(240, 170, 185);
  ellipse(-2, -9, 3, 13);
  pop();

  push();
  translate(16, -30);
  rotate(0.15);
  fill(225, 215, 205);
  ellipse(1, -10, 7, 20);
  fill(240, 170, 185);
  ellipse(1, -9, 3, 13);
  pop();

  // Head, Eye + Nose
  fill(225, 215, 205);
  circle(14, -25, 17);
  fill(40);
  circle(17, -27, 3);
  fill(240, 150, 170);
  circle(22, -24, 3);

  pop();
}

// Fourth of July
function drawFourthOfJuly() {
  drawFireworks();
  drawBunting();
}

function drawBunting() {
  let fenceTop = height - 105;

  push();
  noStroke();

  for (let x = 70; x < width - 30; x += 120) {
    fill(200, 35, 45);
    arc(x, fenceTop + 12, 60, 44, 0, PI);
    fill(250);
    arc(x, fenceTop + 12, 44, 32, 0, PI);
    fill(40, 60, 140);
    arc(x, fenceTop + 12, 26, 18, 0, PI);

    // Little White Star in the Middle
    fill(250);
    circle(x, fenceTop + 15, 4);
  }

  pop();
}

// Thanksgiving
function drawThanksgiving() {
  let groundY = height - 60;
  let spread = min(1, (width - 60) / 560);

  // Hay Bale + Pumpkins
  let baleX = width / 2 - 185 * spread;
  drawHayBale(baleX, groundY + 4);
  drawHarvestPumpkin(baleX - 8, groundY - 26, 0.8, [225, 120, 35]);
  drawHarvestPumpkin(baleX + 22, groundY - 22, 0.55, [240, 200, 150]);
  drawHarvestPumpkin(baleX + 50, groundY + 6, 0.7, [210, 100, 30]);

  // Turkey
  drawTurkey(width / 2 + 165 * spread, groundY + 8);
}

function drawHayBale(x, y) {
  push();
  translate(x, y);
  noStroke();

  // Bale
  fill(215, 180, 95);
  rect(-38, -34, 76, 34, 5);

  // Straw Lines
  stroke(185, 145, 65);
  strokeWeight(1);
  for (let i = -32; i < 34; i += 7) {
    line(i, -30, i + 3, -4);
  }

  // Twine
  stroke(150, 105, 50);
  strokeWeight(2);
  line(-38, -24, 38, -24);
  line(-38, -10, 38, -10);

  pop();
}

// Harvest Pumpkin
function drawHarvestPumpkin(x, y, size, c) {
  push();
  translate(x, y);
  scale(size);
  noStroke();

  fill(c[0] * 0.88, c[1] * 0.88, c[2] * 0.88);
  ellipse(-12, 0, 24, 30);
  ellipse(12, 0, 24, 30);
  fill(c[0], c[1], c[2]);
  ellipse(0, 0, 26, 33);

  fill(90, 110, 45);
  rect(-2.5, -22, 5, 8, 2);

  pop();
}

// Turkey
function drawTurkey(x, y) {
  let bob = sin(frameCount * 0.12) * 2;

  push();
  translate(x, y);
  noStroke();

  // Tail Feathers
  let featherColors = [[150, 70, 35], [200, 110, 40], [230, 170, 60], [190, 60, 40]];
  for (let i = 0; i < 9; i++) {
    let a = map(i, 0, 8, -PI * 0.92, -PI * 0.08);
    let c = featherColors[i % featherColors.length];

    push();
    translate(-6, -26);
    rotate(a + HALF_PI);
    fill(c[0], c[1], c[2]);
    ellipse(0, -20, 13, 40);
    pop();
  }

  // Legs
  stroke(210, 140, 50);
  strokeWeight(2);
  line(-4, -8, -6, 0);
  line(4, -8, 6, 0);
  noStroke();

  // Body
  fill(110, 65, 40);
  ellipse(0, -18, 30, 26);

  // Neck + Head
  fill(125, 80, 50);
  ellipse(10, -30 + bob, 9, 16);
  fill(185, 150, 130);
  circle(12, -38 + bob, 11);

  // Eye, Beak + Red Wattle
  fill(30);
  circle(14, -40 + bob, 2.5);
  fill(240, 180, 50);
  triangle(17, -39 + bob, 17, -36 + bob, 22, -37 + bob);
  fill(200, 40, 40);
  ellipse(16, -32 + bob, 4, 9);

  pop();
}

function drawFence() {
  push();
  noStroke();

  let fenceTop = height - 105;
  let groundY = height - 60;

  // Rails
  fill(130, 90, 55);
  rect(0, fenceTop + 12, width, 6);
  rect(0, fenceTop + 30, width, 6);

  // Snow on Rails
  fill(250, 252, 255);
  rect(0, fenceTop + 12 - snowAmount * 4, width, snowAmount * 4);
  rect(0, fenceTop + 30 - snowAmount * 4, width, snowAmount * 4);

  // Pickets
  fill(130, 90, 55);
  for (let x of picketPositions(picketSpacing())) {
    rect(x, fenceTop, 10, groundY - fenceTop);
    triangle(x, fenceTop, x + 10, fenceTop, x + 5, fenceTop - 8);
  }

  pop();
}

// Left Edge of Every Fence Post
function picketPositions(spacing) {
  let positions = [];

  for (let x = 10; x < width; x += spacing) {
    positions.push(x);
  }

  return positions;
}

// Calendar Rows (Phones: Two Rows of 12 So All 24 Days Fit)
function calendarRows() {
  if (dayPickets(24, 24).length < 24) {
    return 2;
  }

  return 1;
}

// Post Spacing (Closer to Fit the Days)
function picketSpacing() {
  let spacing = 30;

  if (holidayActive() === true) {
    let needed = 24 / calendarRows();

    while (spacing > 24 && dayPickets(spacing, needed).length < needed) {
      spacing -= 1;
    }
  }

  return spacing;
}

// The Posts That Get a Day
function dayPickets(spacing, count) {
  let open = [];

  for (let x of picketPositions(spacing)) {
    let middle = x + 5;
    let behindTrunk = abs(middle - width / 2) < 20;
    let offScreen = middle < 12 || middle > width - 12;

    // Snowman Blocks Posts (Door 9)
    let behindSnowman = adventDay >= 9 && abs(middle - snowmanX()) < 26;

    if (behindTrunk === false && behindSnowman === false && offScreen === false) {
      open.push(x);
    }
  }

  if (open.length <= count) {
    return open;
  }

  // Posts Closest to the Middle
  let bestStart = 0;
  let bestOffCenter = width;

  for (let start = 0; start + count - 1 < open.length; start++) {
    let center = (open[start] + open[start + count - 1]) / 2;
    let offCenter = abs(center - width / 2);

    if (offCenter < bestOffCenter) {
      bestOffCenter = offCenter;
      bestStart = start;
    }
  }

  return open.slice(bestStart, bestStart + count);
}

// Fence Post Calendar
function drawDayPosts() {
  let fenceTop = height - 105;
  let spacing = picketSpacing();
  let rows = calendarRows();
  let posts = dayPickets(spacing, 24 / rows);

  let tagWidth = 18;
  let tagHeight = 14;

  push();
  textAlign(CENTER, CENTER);
  textSize(10);
  noStroke();

  // Phones: Second Row Sits Between the Rails
  for (let i = 0; i < posts.length * rows; i++) {
    let door = i + 1;
    let x = posts[i % posts.length] + 5;
    let y = fenceTop + 3 + floor(i / posts.length) * 21;

    // Today's Post Glows
    if (door === adventDay) {
      fill(255, 215, 90, 120 + sin(frameCount * 0.1) * 80);
      rect(x - tagWidth / 2 - 2, y - tagHeight / 2 - 2, tagWidth + 4, tagHeight + 4, 4);
    }

    // Opened Red, Future Green
    if (door <= adventDay) {
      fill(160, 30, 40);
    } else {
      fill(35, 85, 55);
    }
    rect(x - tagWidth / 2, y - tagHeight / 2, tagWidth, tagHeight, 3);

    fill(255, 230, 160);
    text(door, x, y + 1);
  }

  pop();
}

// Advent Calendar
let adventDay = 0; // 0 = Before Dec 1, 1-24 = Doors, 25 = Christmas
let lastRealDate = new Date().getDate();
let doorTimer = 0;

// What Each Door Adds
let adventDoors = [
  "The first lights",
  "Red ornaments",
  "Snowflake ornaments",
  "More lights",
  "Gold ornaments",
  "Candy canes",
  "Garland on the fence",
  "Even more lights",
  "A snowman",
  "Blue ornaments",
  "A cardinal visits",
  "Icicles",
  "The first present",
  "Silver ornaments",
  "Lights on every branch",
  "Another present",
  "Lanterns on the fence",
  "A scarf for the snowman",
  "More presents",
  "Golden bells",
  "Northern lights on the longest night",
  "Stockings on the fence",
  "The last presents",
  "The star on top + Santa",
];

// Which Door Each Ornament Shows Up On
let decorationDays = { red: 2, flake: 3, gold: 5, candy: 6, blue: 10, silver: 14, bell: 20 };

let ornamentColors = {
  red: [210, 40, 50],
  gold: [240, 190, 60],
  blue: [70, 130, 230],
  silver: [215, 220, 230],
};

// Presents (Distance From Trunk, Size, Color)
let presents = [
  { x: -60, w: 34, h: 26, color: [190, 40, 50] },
  { x: 45, w: 28, h: 22, color: [40, 110, 70] },
  { x: -25, w: 24, h: 30, color: [60, 100, 190] },
  { x: 85, w: 36, h: 20, color: [230, 180, 60] },
  { x: -98, w: 26, h: 18, color: [150, 60, 160] },
  { x: 15, w: 30, h: 16, color: [235, 235, 240] },
  { x: 122, w: 22, h: 26, color: [200, 60, 90] },
];

// Music Box Carols (Public Domain)
// Notes Are "Note Beats" Pairs: "E4 1" = E Above Middle C for 1 Beat
let songs = [
  {
    name: "Jingle Bells",
    tempo: 190,
    notes:
      "E4 1 E4 1 E4 2 E4 1 E4 1 E4 2 E4 1 G4 1 C4 1.5 D4 0.5 E4 4 " +
      "F4 1 F4 1 F4 1.5 F4 0.5 F4 1 E4 1 E4 1 E4 0.5 E4 0.5 E4 1 D4 1 D4 1 E4 1 D4 2 G4 2 " +
      "E4 1 E4 1 E4 2 E4 1 E4 1 E4 2 E4 1 G4 1 C4 1.5 D4 0.5 E4 4 " +
      "F4 1 F4 1 F4 1.5 F4 0.5 F4 1 E4 1 E4 1 E4 0.5 E4 0.5 G4 1 G4 1 F4 1 D4 1 C4 4",
  },
  {
    name: "We Wish You a Merry Christmas",
    tempo: 170,
    notes:
      "D4 1 G4 1 G4 0.5 A4 0.5 G4 0.5 F#4 0.5 E4 1 E4 1 " +
      "E4 1 A4 1 A4 0.5 B4 0.5 A4 0.5 G4 0.5 F#4 1 D4 1 " +
      "D4 1 B4 1 B4 0.5 C5 0.5 B4 0.5 A4 0.5 G4 1 E4 1 " +
      "D4 0.5 D4 0.5 E4 1 A4 1 F#4 1 G4 3",
  },
  {
    name: "Deck the Halls",
    tempo: 150,
    notes:
      "G4 1.5 F4 0.5 E4 1 D4 1 C4 1 D4 1 E4 1 C4 1 " +
      "D4 0.5 E4 0.5 F4 0.5 D4 0.5 E4 1.5 D4 0.5 C4 1 B3 1 C4 2 " +
      "G4 1.5 F4 0.5 E4 1 D4 1 C4 1 D4 1 E4 1 C4 1 " +
      "D4 0.5 E4 0.5 F4 0.5 D4 0.5 E4 1.5 D4 0.5 C4 1 B3 1 C4 2 " +
      "D4 1.5 E4 0.5 F4 1 D4 1 E4 1.5 F4 0.5 G4 1 D4 1 " +
      "E4 0.5 F#4 0.5 G4 1 A4 0.5 B4 0.5 C5 1 B4 1 A4 1 G4 2 " +
      "G4 1.5 F4 0.5 E4 1 D4 1 C4 1 D4 1 E4 1 C4 1 " +
      "A4 0.5 A4 0.5 A4 0.5 A4 0.5 G4 1.5 F4 0.5 E4 1 D4 1 C4 2",
  },
  {
    name: "Silent Night",
    tempo: 170,
    notes:
      "G4 1.5 A4 0.5 G4 1 E4 3 G4 1.5 A4 0.5 G4 1 E4 3 " +
      "D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 " +
      "A4 2 A4 1 C5 1.5 B4 0.5 A4 1 G4 1.5 A4 0.5 G4 1 E4 3 " +
      "A4 2 A4 1 C5 1.5 B4 0.5 A4 1 G4 1.5 A4 0.5 G4 1 E4 3 " +
      "D5 2 D5 1 F5 1.5 D5 0.5 B4 1 C5 3 E5 3 " +
      "C5 1 G4 1 E4 1 G4 1.5 F4 0.5 D4 1 C4 6",
  },
  {
    name: "Carol of the Bells",
    tempo: 170,
    notes:
      "A#4 1 A4 0.5 A#4 0.5 G4 1 A#4 1 A4 0.5 A#4 0.5 G4 1 " +
      "A#4 1 A4 0.5 A#4 0.5 G4 1 A#4 1 A4 0.5 A#4 0.5 G4 1 " +
      "D5 1 C5 0.5 D5 0.5 A#4 1 D5 1 C5 0.5 D5 0.5 A#4 1 " +
      "D5 1 C5 0.5 D5 0.5 A#4 1 D5 1 C5 0.5 D5 0.5 A#4 1 " +
      "A#4 1 A4 0.5 A#4 0.5 G4 1 A#4 1 A4 0.5 A#4 0.5 G4 1 " +
      "A#4 1 A4 0.5 A#4 0.5 G4 1 G4 3",
  },
];

// Music Player
let audio;
let musicVolume;
let musicOn = false; // Starts Muted (Tap ♪ to Play)
let songIndex = -1;
let songEnd = 0;
let lastVolume = -1;

// Holiday Recordings (See audio/CREDITS.txt)
let carols = [
  { name: "Jingle Bells", band: "U.S. Air Force Band", file: "audio/jingle-bells.m4a" },
  { name: "We Wish You a Merry Christmas", band: "U.S. Air Force Band", file: "audio/we-wish-you.m4a" },
  { name: "Deck the Halls", band: "U.S. Air Force Band", file: "audio/deck-the-halls.m4a" },
  { name: "Good King Wenceslas", band: "U.S. Army Band", file: "audio/good-king-wenceslas.m4a" },
  { name: "Here We Come A-wassailing", band: "U.S. Army Band", file: "audio/wassailing.m4a" },
  { name: "The Merry Bells of Speyer", band: "U.S. Air Force Band", file: "audio/bells-of-speyer.m4a" },
  { name: "Joy to the World", band: "U.S. Army Band", file: "audio/joy-to-the-world.m4a" },
  { name: "O Tannenbaum", band: "U.S. Army Band", file: "audio/o-tannenbaum.m4a" },
  { name: "Hark! The Herald Angels Sing", band: "U.S. Army Band", file: "audio/hark-the-herald.m4a" },
  { name: "Silent Night", band: "U.S. Air Force Band", file: "audio/silent-night.m4a" },
  { name: "The First Noel", band: "U.S. Air Force Band", file: "audio/first-noel.m4a" },
  { name: "Angels We Have Heard on High", band: "U.S. Army Band", file: "audio/angels-we-have-heard.m4a" },
  { name: "O Come, O Come Emmanuel", band: "U.S. Air Force Band", file: "audio/o-come-emmanuel.m4a" },
  { name: "O Little Town of Bethlehem", band: "U.S. Air Force Band", file: "audio/o-little-town.m4a" },
  { name: "God Rest Ye Merry Gentlemen", band: "U.S. Air Force Band", file: "audio/god-rest-ye.m4a" },
  { name: "Away in a Manger", band: "U.S. Air Force Band", file: "audio/away-in-a-manger.m4a" },
  { name: "Carol of the Bells", band: "U.S. Air Force Band", file: "audio/carol-of-the-bells.m4a" },
  { name: "Parade of the Wooden Soldiers", band: "U.S. Air Force Band", file: "audio/wooden-soldiers.m4a" },
  { name: "Waltz of the Flowers", band: "U.S. Army Band", file: "audio/waltz-of-the-flowers.m4a" },
  { name: "In the Bleak Midwinter", band: "U.S. Air Force Band", file: "audio/bleak-midwinter.m4a" },
  { name: "Coventry Carol", band: "U.S. Army Band", file: "audio/coventry-carol.m4a" },
  { name: "Lo, How a Rose E'er Blooming", band: "U.S. Army Band", file: "audio/lo-how-a-rose.m4a" },
  { name: "He Is Born", band: "U.S. Air Force Band", file: "audio/he-is-born.m4a" },
  { name: "O Holy Night", band: "U.S. Air Force Band", file: "audio/o-holy-night.m4a" },
];
let carolVolume; // Recordings Play Through Web Audio, So One Click Unlocks Every Song (Even in Safari)
let carolIndex = -1;
let carolSource;
let carolLastVolume = -1;
let recordingsWork = true; // false = Files Missing, So the Music Box Carols Play Instead

// Dec 1-24 = That Door, Dec 25-31 = Christmas, Any Other Month = 0
function adventDayFor(date) {
  if (date.getMonth() !== 11) {
    return 0;
  }

  return min(date.getDate(), 25);
}

// Decorations Follow the Calendar Date
function updateAdvent() {
  adventDay = adventDayFor(calendarDate);

  // Door Opens on a Real New Day
  let realDate = new Date().getDate();
  if (realDate !== lastRealDate) {
    lastRealDate = realDate;

    if (dayOffset === 0 && adventDay > 0) {
      doorTimer = 180;
    }
  }

  if (doorTimer > 0) {
    doorTimer--;
  }
}

// Advent Extras On in December
function holidayActive() {
  return adventDay > 0;
}

// Sound Starts on a Click or Key
function startAudio() {
  if (audio === undefined) {
    // iPhone: Play Even With the Ring Switch on Silent
    if (navigator.audioSession !== undefined) {
      navigator.audioSession.type = "playback";
    }

    audio = new AudioContext();
    musicVolume = audio.createGain();
    musicVolume.gain.value = 0;
    musicVolume.connect(audio.destination);

    // Recordings Get Their Own Volume
    carolVolume = audio.createGain();
    carolVolume.gain.value = 0;
    carolVolume.connect(audio.destination);
  }

  audio.resume();
}

// Audio Files Missing: Use the Music Box
function recordingsMissing() {
  recordingsWork = false;
  carolVolume.gain.value = 0;

  if (carolSource !== undefined) {
    carolSource.stop();
  }
}

// Each December Day Has Its Own Song
function songForDay() {
  return (calendarDate.getDate() - 1) % carols.length;
}

// Load + Loop a Day's Carol
async function playCarol(index) {
  carolIndex = index;

  try {
    // Request the song
    const response = await fetch(carols[index].file);

    // Turn it into sound Web Audio can play
    const data = await response.arrayBuffer();
    const song = await audio.decodeAudioData(data);

    // Day Changed While Loading? Skip It
    if (index !== carolIndex) {
      return;
    }

    // Swap Out Yesterday's Song
    if (carolSource !== undefined) {
      carolSource.stop();
    }

    carolSource = audio.createBufferSource();
    carolSource.buffer = song;
    carolSource.loop = true;
    carolSource.connect(carolVolume);
    carolSource.start();
  } catch (error) {
    console.log("Carol recording did not load, using the music box:", error);
    recordingsMissing();
  }
}

// Now Playing Text
function nowPlayingText() {
  if (recordingsWork === true && carolIndex >= 0) {
    return carols[carolIndex].name + " · " + carols[carolIndex].band;
  }

  if (recordingsWork === false && songIndex >= 0) {
    return songs[songIndex].name + " · Music box";
  }

  return "";
}

function updateMusic() {
  if (audio === undefined) {
    return;
  }

  // Music Plays in December
  let musicWanted = holidayActive() === true && musicOn === true;

  // Recordings: Today's Song
  if (recordingsWork === true) {
    if (musicWanted === true && songForDay() !== carolIndex) {
      playCarol(songForDay());
    }

    // Fade the Recordings In + Out
    let carolLevel = 0;
    if (musicWanted === true) {
      carolLevel = 0.9;
    }

    if (carolLevel !== carolLastVolume) {
      carolVolume.gain.setTargetAtTime(carolLevel, audio.currentTime, 0.3);
      carolLastVolume = carolLevel;
    }

    // Music Box Quiet During Recordings
    musicWanted = false;
  }

  // Music Box Carols (Backup)
  let volume = 0;
  if (musicWanted === true) {
    volume = 0.25;
  }

  // Fade In + Out
  if (volume !== lastVolume) {
    musicVolume.gain.setTargetAtTime(volume, audio.currentTime, 0.3);
    lastVolume = volume;
  }

  // Next Song When This One Ends
  if (volume > 0 && audio.currentTime > songEnd) {
    playNextSong();
  }
}

function playNextSong() {
  // Random Song (Math.random)
  let next = floor(Math.random() * songs.length);
  if (next === songIndex) {
    next = (next + 1) % songs.length;
  }
  songIndex = next;

  let song = songs[songIndex];
  let parts = song.notes.trim().split(" ");
  let beat = 60 / song.tempo;
  let time = audio.currentTime + 0.2;

  // Line Up Every Note of the Song
  for (let i = 0; i < parts.length; i += 2) {
    playNote(noteToFrequency(parts[i]), time);
    time += float(parts[i + 1]) * beat;
  }

  // Short Pause Between Songs
  songEnd = time + 2;
}

// "A#4" -> Frequency in Hz (A4 = 440)
function noteToFrequency(note) {
  let names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  let name = note.slice(0, -1);
  let octave = int(note.slice(-1));
  let midi = names.indexOf(name) + (octave + 1) * 12;

  return 440 * pow(2, (midi - 69) / 12);
}

// Music Box Sound
function playNote(frequency, startTime) {
  let rings = [1, 2, 4];
  let loudness = [0.6, 0.2, 0.06];

  for (let i = 0; i < rings.length; i++) {
    let tone = audio.createOscillator();
    let fade = audio.createGain();

    tone.frequency.value = frequency * rings[i];
    fade.gain.setValueAtTime(0.0001, startTime);
    fade.gain.exponentialRampToValueAtTime(loudness[i], startTime + 0.01);
    fade.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.5);

    tone.connect(fade);
    fade.connect(musicVolume);
    tone.start(startTime);
    tone.stop(startTime + 1.6);
  }
}

// Lights + Ornaments at the Branch Tips
function drawHolidayTree() {
  push();
  noStroke();

  // Lights Fill In Over the Days
  let lightAmount = 0;
  if (adventDay >= 1) {
    lightAmount = 0.1;
  }
  if (adventDay >= 4) {
    lightAmount = 0.3;
  }
  if (adventDay >= 8) {
    lightAmount = 0.55;
  }
  if (adventDay >= 15) {
    lightAmount = 1;
  }

  for (let spot of lightSpots) {
    let leaf = spot.leaf;

    // Light
    if (leaf.lightOrder < lightAmount) {
      let c = leaf.lightColor;
      let glowAmount = 0.6 + sin(frameCount * 0.06 + leaf.twinkle) * 0.4;

      fill(c[0], c[1], c[2], glowAmount * 70);
      circle(spot.x, spot.y, 10);

      fill(c[0], c[1], c[2], glowAmount * 255);
      circle(spot.x, spot.y, 3.5);
    }

    // Ornament
    if (leaf.hasDecoration === true && adventDay >= decorationDays[leaf.decoration]) {
      drawDecoration(spot.x, spot.y, leaf.decoration);
    }
  }

  // Cardinal Sits on One Branch
  if (adventDay >= 11 && lightSpots.length > 0) {
    let perch = lightSpots[floor(lightSpots.length * 0.62)];
    drawCardinal(perch.x, perch.y);
  }

  // Lanterns on the Fence
  if (adventDay >= 17) {
    drawLanterns();
  }

  // Star on the Highest Tip
  if (adventDay >= 24 && lightSpots.length > 0) {
    let top = lightSpots[0];
    for (let spot of lightSpots) {
      if (spot.y < top.y) {
        top = spot;
      }
    }

    drawTreeStar(top.x, top.y - 8);
  }

  pop();
}

function drawDecoration(x, y, kind) {
  push();

  // Hook
  stroke(200, 200, 200, 150);
  strokeWeight(0.6);
  line(x, y, x, y + 5);

  if (kind === "candy") {
    // Candy Cane
    noFill();
    strokeWeight(2);
    stroke(255);
    arc(x + 2, y + 6, 4, 4, PI, TWO_PI);
    line(x, y + 6, x, y + 13);

    stroke(220, 40, 40);
    point(x, y + 8);
    point(x, y + 11);
    point(x + 3, y + 5);
  } else if (kind === "flake") {
    // Snowflake Ornament
    stroke(240, 248, 255);
    strokeWeight(1);

    for (let i = 0; i < 3; i++) {
      let a = i * PI / 3;
      line(x - cos(a) * 4, y + 9 - sin(a) * 4, x + cos(a) * 4, y + 9 + sin(a) * 4);
    }
  } else if (kind === "bell") {
    // Golden Bell
    noStroke();
    fill(235, 190, 70);
    arc(x, y + 12, 9, 13, PI, TWO_PI);
    rect(x - 5, y + 11, 10, 2, 1);
    fill(180, 130, 40);
    circle(x, y + 13.5, 2.5);
  } else {
    // Ornament Ball + Shine
    let c = ornamentColors[kind];
    noStroke();
    fill(c[0], c[1], c[2]);
    circle(x, y + 8, 6.5);
    fill(255, 190);
    circle(x - 1.2, y + 6.8, 2);
  }

  pop();
}

function drawCardinal(x, y) {
  push();
  translate(x, y - 3);
  noStroke();

  // Tail
  fill(170, 25, 30);
  triangle(-5, 0, -13, 4, -11, -2);

  // Body + Head
  fill(210, 35, 40);
  ellipse(0, 0, 13, 9);
  circle(5, -4, 7);
  triangle(3, -7, 6, -7, 3, -11);

  // Mask + Beak + Eye
  fill(30);
  circle(7, -3.5, 3.5);
  fill(240, 150, 40);
  triangle(8, -5, 8, -2.5, 11, -3.5);
  fill(255);
  circle(6, -5, 1);

  pop();
}

function drawTreeStar(x, y) {
  push();
  translate(x, y);
  rotate(sin(frameCount * 0.02) * 0.15);
  noStroke();

  // Glow
  let glow = 0.7 + sin(frameCount * 0.08) * 0.3;
  fill(255, 220, 120, 50 * glow);
  circle(0, 0, 44);
  fill(255, 230, 140, 80 * glow);
  circle(0, 0, 26);

  // Five Point Star
  fill(255, 215, 80);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let r = 11;
    if (i % 2 === 1) {
      r = 4.5;
    }

    let a = -HALF_PI + i * PI / 5;
    vertex(cos(a) * r, sin(a) * r);
  }
  endShape(CLOSE);

  pop();
}

// Garland, Icicles + Stockings on the Fence
function drawFenceDecorations() {
  let fenceTop = height - 105;
  let railBottom = fenceTop + 18;

  push();

  // Garland (Door 7)
  if (adventDay >= 7) {
    noFill();
    stroke(40, 115, 60);
    strokeWeight(4);

    for (let x = 0; x < width; x += 60) {
      arc(x + 30, fenceTop + 12, 60, 18, 0, PI);
    }

    // Red Bows
    noStroke();
    fill(200, 30, 40);
    for (let x = 0; x < width; x += 120) {
      triangle(x, fenceTop + 12, x - 6, fenceTop + 7, x - 6, fenceTop + 17);
      triangle(x, fenceTop + 12, x + 6, fenceTop + 7, x + 6, fenceTop + 17);
      circle(x, fenceTop + 12, 4);
    }
  }

  // Icicles (Door 12)
  if (adventDay >= 12) {
    noStroke();
    fill(220, 235, 250, 210);

    for (let x = 2; x < width; x += 7) {
      let icicle = 4 + noise(x * 0.1) * 9;
      triangle(x, railBottom, x + 3, railBottom, x + 1.5, railBottom + icicle);
    }
  }

  // Stockings (Door 22)
  if (adventDay >= 22) {
    let stockingColors = [[190, 35, 45], [35, 110, 65], [190, 35, 45]];

    for (let i = 0; i < 3; i++) {
      let x = width * (0.08 + i * 0.07);
      let c = stockingColors[i];

      noStroke();
      fill(c[0], c[1], c[2]);
      rect(x - 5, railBottom, 10, 18, 2);
      ellipse(x + 2, railBottom + 18, 16, 9);

      // White Cuff
      fill(245);
      rect(x - 6, railBottom - 2, 12, 5, 2);
    }
  }

  pop();
}

// Lanterns (Door 17)
function drawLanterns() {
  let fenceTop = height - 105;

  noStroke();

  // Every Other Post
  let posts = picketPositions(picketSpacing());

  for (let i = 0; i < posts.length; i += 2) {
    let x = posts[i];
    let flicker = 0.8 + noise(x, frameCount * 0.05) * 0.4;

    fill(255, 190, 90, 60 * flicker);
    circle(x + 5, fenceTop - 13, 16);

    fill(255, 225, 150, 230 * flicker);
    circle(x + 5, fenceTop - 13, 5);
  }
}

// Snowman Spot
function snowmanX() {
  return width / 2 + min(220, width * 0.38);
}

function drawSnowman() {
  // Snowman Arrives on Door 9
  if (adventDay < 9) {
    return;
  }

  let x = snowmanX();
  let y = height - 60;

  push();
  noStroke();

  // Snow Balls
  fill(240, 245, 250);
  circle(x, y - 14, 30);
  circle(x, y - 37, 22);
  circle(x, y - 54, 16);

  // Coal Eyes + Buttons
  fill(30);
  circle(x - 3, y - 56, 2.5);
  circle(x + 3, y - 56, 2.5);
  circle(x, y - 40, 2.5);
  circle(x, y - 33, 2.5);

  // Carrot Nose
  fill(240, 130, 40);
  triangle(x, y - 54, x, y - 51, x + 9, y - 52);

  // Stick Arms
  stroke(100, 70, 45);
  strokeWeight(1.5);
  line(x - 10, y - 38, x - 24, y - 46);
  line(x + 10, y - 38, x + 24, y - 47);

  // Hat
  noStroke();
  fill(25);
  rect(x - 10, y - 63, 20, 3);
  rect(x - 6, y - 74, 12, 11);

  // Scarf (Door 18)
  if (adventDay >= 18) {
    fill(200, 35, 45);
    rect(x - 9, y - 48, 18, 4, 2);
    rect(x + 3, y - 47, 4, 12, 2);
  }

  pop();
}

function drawPresents() {
  // More Presents as Christmas Gets Closer
  let count = 0;
  if (adventDay >= 13) {
    count = 1;
  }
  if (adventDay >= 16) {
    count = 2;
  }
  if (adventDay >= 19) {
    count = 4;
  }
  if (adventDay >= 23) {
    count = 6;
  }
  if (adventDay >= 25) {
    count = 7;
  }

  let groundY = height - 60;

  push();
  noStroke();

  for (let i = 0; i < count; i++) {
    let gift = presents[i];
    let x = width / 2 + gift.x;
    let c = gift.color;

    // Box
    fill(c[0], c[1], c[2]);
    rect(x - gift.w / 2, groundY - gift.h, gift.w, gift.h, 2);

    // Ribbon + Bow
    fill(250, 225, 120);
    rect(x - 2, groundY - gift.h, 4, gift.h);
    rect(x - gift.w / 2, groundY - gift.h / 2 - 2, gift.w, 4);
    ellipse(x - 4, groundY - gift.h - 2, 8, 5);
    ellipse(x + 4, groundY - gift.h - 2, 8, 5);
  }

  pop();
}

// Northern Lights (Door 21)
function drawAurora() {
  // Only at Night Under a Clear Sky
  let auroraAmount = nightAmount * (1 - cloudAmount);

  if (auroraAmount < 0.05) {
    return;
  }

  push();
  strokeWeight(5);

  for (let x = 0; x < width; x += 4) {
    let wave = noise(x * 0.004, frameCount * 0.004);
    let top = 30 + wave * 120;

    stroke(80, 255, 170, wave * 70 * auroraAmount);
    line(x, top, x, top + 100 * wave);
  }

  pop();
}

// Christmas Day Banner
function drawChristmasBanner() {
  drawBanner("Merry Christmas");
}

// Festive Banner
function drawBanner(words) {
  let glow = 0.75 + sin(frameCount * 0.05) * 0.25;
  let size = min(64, 64 * (width - 40) / titleWidth(words, 64));
  let place = besideInfoCard(titleWidth(words, size), size * 1.1);

  push();
  textAlign(CENTER, CENTER);
  drawTitle(words, place.x, place.y, size, 255 * glow);
  pop();
}

// Door Opening
function drawAdventDoor() {
  if (doorTimer <= 0 || adventDay === 0 || adventDay === 25) {
    return;
  }

  push();
  textAlign(CENTER, CENTER);
  noStroke();

  // Fade Out at the End
  let fadeAmount = 255;
  if (doorTimer < 30) {
    fadeAmount = map(doorTimer, 30, 0, 255, 0);
  }

  // Card Fits the Door's Name
  let cardWidth = max(230, scriptWidth(adventDoors[adventDay - 1], 28) + 48);
  let cardHeight = 76;

  // Beside the Info Card
  let place = besideInfoCard(cardWidth, cardHeight);
  let left = place.x - cardWidth / 2;
  let top = place.y - cardHeight / 2;

  // Card Behind the Door
  fill(250, 250, 252, fadeAmount);
  rect(left, top, cardWidth, cardHeight, 16);

  fill(200, 40, 50, fadeAmount);
  textSize(11);
  textStyle(BOLD);
  text("DOOR " + adventDay, place.x, top + 18);
  textStyle(NORMAL);

  drawScript(adventDoors[adventDay - 1], place.x, top + 46, 28, color(40, fadeAmount));

  // Door Swings Open Over Half a Second
  let open = constrain(map(doorTimer, 180, 150, 0, 1), 0, 1);
  let doorWidth = cardWidth * (1 - open);

  if (doorWidth > 1) {
    fill(200, 40, 50, fadeAmount);
    rect(left, top, doorWidth, cardHeight, 16);

    fill(255, 255, 255, fadeAmount);
    textSize(28);
    textStyle(BOLD);
    text(adventDay, left + doorWidth / 2, top + cardHeight / 2);
    textStyle(NORMAL);
  }

  pop();
}
