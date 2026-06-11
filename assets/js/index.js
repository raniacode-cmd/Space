const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

navLinks.forEach((link) => {
  link.addEventListener("click", function (x) {
    x.preventDefault();

    const sectionId = this.dataset.section;

    sections.forEach((section) => {
      section.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");

    navLinks.forEach((item) => {
      item.classList.remove("bg-blue-500/10", "text-blue-400");
      item.classList.add("text-slate-300");
    });

    this.classList.add("bg-blue-500/10", "text-blue-400");
    this.classList.remove("text-slate-300");
  });
});



async function getTodaysAPOD() {
  const img = document.getElementById("apod-image");
  const loading = document.getElementById("apod-loading");

  try {
    loading.classList.remove("hidden");

    const response = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
    );

    const data = await response.json();
    console.log(data);

    if (data.media_type === "image") {
      img.src = data.url;
    } else {
      img.src =
        "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200";
    }

  } catch (err) {
    console.log("Error:", err);

    img.src =
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200";

  } finally {
    loading.classList.add("hidden");
  }
}

getTodaysAPOD();




async function getUpcomingLaunches() {
  try {
    const response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );

    const finalData = await response.json();
    console.log(finalData);

  } catch (err) {
    console.log(err);
  }
}

getUpcomingLaunches();



const launchesGrid = document.getElementById("launches-grid");

async function getLaunches() {
  try {
    const response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );

    const data = await response.json();

    launchesGrid.innerHTML = "";

    data.results.forEach((launch) => {
      launchesGrid.innerHTML += `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">

          <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
          <img
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80"
          class="w-full h-full object-cover"
          alt="${launch.name}"
        />

            <div class="absolute top-3 right-3">
              <span class="px-3 py-1 bg-green-500/90 text-white rounded-full text-xs font-semibold">
                ${launch.status?.name || "Unknown"}
              </span>
            </div>
          </div>

          <div class="p-5">

            <h4 class="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
              ${launch.name}
            </h4>

            <p class="text-sm text-slate-400 mb-3">
              {launch.launch_service_provider?.name || "Unknown"}
            </p>

            <div class="space-y-2 text-sm text-slate-300">

              <div>
                 ${new Date(launch.net).toLocaleDateString()}
              </div>

              <div>
                 ${new Date(launch.net).toLocaleTimeString()}
              </div>

              <div>
                 ${launch.rocket?.configuration?.name || "Rocket"}
              </div>

              <div class="line-clamp-1">
                 ${launch.pad?.location?.name || "Unknown"}
              </div>

            </div>

          </div>
        </div>
      `;
    });

  } catch (error) {
    console.log(error);
  }
}

getLaunches();




const grid = document.getElementById("planets-grid");

const detailName = document.getElementById("planet-detail-name");
const detailImage = document.getElementById("planet-detail-image");
const detailDescription = document.getElementById("planet-detail-description");

const distance = document.getElementById("planet-distance");
const radius = document.getElementById("planet-radius");
const mass = document.getElementById("planet-mass");
const density = document.getElementById("planet-density");
const orbital = document.getElementById("planet-orbital-period");
const rotation = document.getElementById("planet-rotation");
const moons = document.getElementById("planet-moons");
const gravity = document.getElementById("planet-gravity");

const discoverer = document.getElementById("planet-discoverer");
const discoveryDate = document.getElementById("planet-discovery-date");
const bodyType = document.getElementById("planet-body-type");
const volume = document.getElementById("planet-volume");

const perihelion = document.getElementById("planet-perihelion");
const aphelion = document.getElementById("planet-aphelion");
const eccentricity = document.getElementById("planet-eccentricity");
const inclination = document.getElementById("planet-inclination");
const axialTilt = document.getElementById("planet-axial-tilt");
const temp = document.getElementById("planet-temp");
const escape = document.getElementById("planet-escape");

const planetImages = {
  Mercury: "./imge/mercury.png",
  Venus: "./imge/venus.png",
  Earth: "./imge/earth.png",
  Mars: "./imge/mars.png",
  Jupiter: "./imge/jupiter.png",
  Saturn: "./imge/saturn.png",
  Uranus: "./imge/uranus.png",
  Neptune: "./imge/neptune.png",
};

const fallbackImage = "./imge/earth.png";
function getPlanetImage(name) {
  return planetImages[name] || fallbackImage;
}
async function getAllPlanets() {
  try {
    console.log("Start Fetch");

    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
      );
    

    console.log(response);

    const data = await response.json();
console.log(data.bodies)
   console.log(data.bodies[0])
renderPlanets(data.bodies)
   console.log(data);

  } catch (err) {
    console.error(err);
  }
}

function renderPlanets(planets) {
  grid.innerHTML = "";

  planets.forEach((planet) => {
    const card = document.createElement("div");

    card.className =
      "planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group";

    const imageSrc = getPlanetImage(planet.name);

    card.innerHTML = `
      <div class="relative mb-3 h-24 flex items-center justify-center">
        <img
          src="${imageSrc}"
          alt="${planet.name}"
          class="w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-300"
          onerror="this.src='${fallbackImage}'"
        />
      </div>

      <h4 class="font-semibold text-center text-sm">
        ${planet.name || "Unknown"}
      </h4>

      <p class="text-xs text-slate-400 text-center">
        ${planet.semimajorAxis || planet.semiMajorAxis || "N/A"}
      </p>
    `;

    card.addEventListener("click", () => {
      showPlanetDetails(planet);
    });

    grid.appendChild(card);
  });
}

function showPlanetDetails(planet) {
  detailName.textContent = planet.name || "Unknown";

  detailImage.src = getPlanetImage(planet.name);

  detailImage.onerror = function () {
    this.src = fallbackImage;
  };

  detailDescription.textContent =
    planet.description || "No description available.";

  distance.textContent =
    planet.semimajorAxis || planet.semiMajorAxis || "N/A";

  radius.textContent = planet.meanRadius || "N/A";

  mass.textContent =
    typeof planet.mass === "object"
      ? JSON.stringify(planet.mass)
      : planet.mass || "N/A";

  density.textContent = planet.density || "N/A";

  orbital.textContent =
    planet.sideralOrbit ||
    planet.orbitalPeriod ||
    "N/A";

  rotation.textContent =
    planet.sideralRotation ||
    planet.rotationPeriod ||
    "N/A";

  moons.textContent = planet.moons
    ? planet.moons.length || planet.moons
    : "0";

  gravity.textContent = planet.gravity || "N/A";

  discoverer.textContent =
    planet.discoveredBy || "Unknown";

  discoveryDate.textContent =
    planet.discoveryDate || "Unknown";

  bodyType.textContent =
    planet.bodyType || "Planet";

  volume.textContent =
    typeof planet.vol === "object"
      ? JSON.stringify(planet.vol)
      : planet.volume || planet.vol || "N/A";

  perihelion.textContent =
    planet.perihelion || "N/A";

  aphelion.textContent =
    planet.aphelion || "N/A";

  eccentricity.textContent =
    planet.eccentricity || "N/A";

  inclination.textContent =
    planet.inclination || "N/A";

  axialTilt.textContent =
    planet.axialTilt || "N/A";

  temp.textContent =
    planet.avgTemp || "N/A";

  escapeVelocity.textContent =
    planet.escape || planet.escapeVelocity || "N/A";
}

document.addEventListener("DOMContentLoaded", () => {
  getAllPlanets();
});
