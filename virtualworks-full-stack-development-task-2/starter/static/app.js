// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Profile Card Generator page (starter). Complete every TODO.
const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bio = document.getElementById("bio");

bio.addEventListener("input", () => {
  document.getElementById("bio-count").textContent = `${bio.value.length} / 280`;
});

function clearErrors() {
  for (const f of fields) document.getElementById(`${f}-error`).textContent = "";
  message.textContent = "";
}

function showErrors(errors) {
  // errors looks like {"name": "Name is required.", "image_url": "..."}; "form" is for the whole form
  for (const [field, text] of Object.entries(errors || {})) {
    const target = document.getElementById(`${field}-error`) || message;
    target.textContent = text;
    target.className = "error";
  }
}

function buildCard(profile) {
  // TODO: build the card with document.createElement and textContent (never innerHTML with user text):
  //       <article class="card"> <img> <h2>name</h2> <p>bio</p> </article>
  //       Set img.src only if profile.image_url starts with "https://"; set img.alt to the name.
  //       Bonus: img.addEventListener("error", ...) to show a placeholder if the image cannot load.
  const card = document.createElement("article");
  card.className = "card";
  return card;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();
  const body = Object.fromEntries(fields.map((f) => [f, document.getElementById(f).value]));
  // TODO: POST /profile with api(); on success replace the card area's content with buildCard(result.data);
  //       on status 400 call showErrors(result.data.errors); on any other error show errorText(result.data)
});
