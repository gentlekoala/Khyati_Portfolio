
const $ = (id) => document.getElementById(id);

const loginView = $("loginView");
const dashboardView = $("dashboardView");

let currentUser = null;

function userKey(email) {
  return "khyati_portfolio_" + email.trim().toLowerCase();
}

function getData(email) {
  const saved = localStorage.getItem(userKey(email));

  if (saved) return JSON.parse(saved);

  return {
    name: $("loginName").value.trim() || "Khyati Shrivastava",
    email,
    password: $("loginPassword").value,

    profile: {
      fullName: "Khyati Shrivastava",
      role: "B.Tech CSE Student | AI Enthusiast",
      about: "Curious about technology, creative problem-solving, and building meaningful digital experiences. I enjoy exploring AI tools and learning by making things.",
      location: "Indore, India",
      skill: "AI, Web & Creative Tech"
    },

    friends: []
  };
}

function saveData() {
  if (currentUser) {
    localStorage.setItem(
      userKey(currentUser.email),
      JSON.stringify(currentUser)
    );
  }
}

function showDashboard() {
  loginView.classList.add("hidden");
  dashboardView.classList.remove("hidden");

  $("topStatus").textContent =
    "Signed in · Your personal space";

  $("welcomeName").textContent =
    currentUser.profile.fullName.split(" ")[0] || currentUser.name;

  $("profileFullName").value =
    currentUser.profile.fullName;

  $("profileRole").value =
    currentUser.profile.role;

  $("profileAbout").value =
    currentUser.profile.about;

  $("profileLocation").value =
    currentUser.profile.location;

  $("profileSkill").value =
    currentUser.profile.skill;

  updatePreview();
  renderFriends();
}

/* LOGIN */

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = $("loginEmail").value.trim().toLowerCase();
  const password = $("loginPassword").value;

  const key = userKey(email);
  const saved = localStorage.getItem(key);

  if (saved) {
    const data = JSON.parse(saved);

    if (data.password !== password) {
      $("loginMessage").textContent =
        "That password doesn't match this demo account. Try your original one.";

      return;
    }

    currentUser = data;

  } else {
    currentUser = getData(email);
    saveData();
  }

  $("loginMessage").textContent = "";

  showDashboard();
});

/* SAVE PROFILE */

$("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();

  currentUser.profile = {
    fullName: $("profileFullName").value.trim(),
    role: $("profileRole").value.trim(),
    about: $("profileAbout").value.trim(),
    location: $("profileLocation").value.trim(),
    skill: $("profileSkill").value.trim()
  };

  saveData();
  updatePreview();

  $("welcomeName").textContent =
    currentUser.profile.fullName.split(" ")[0] || currentUser.name;

  $("profileMessage").textContent =
    "Profile saved in this browser ✦";
});

/* LIVE PROFILE PREVIEW */

function updatePreview() {
  const p = currentUser.profile;

  $("previewAvatar").textContent =
    (p.fullName.trim()[0] || "K").toUpperCase();

  $("previewName").textContent = p.fullName;

  $("previewRole").textContent =
    p.role || "Your role / profession";

  $("previewAbout").textContent =
    p.about || "Tell people a little about yourself.";

  $("previewLocation").textContent =
    p.location || "Your location";

  $("previewSkill").textContent =
    p.skill || "Your interests";

  $("statInterest").textContent =
    p.skill || "Always learning";
}

/* ADD FRIEND */

$("friendForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const friend = {
    id: Date.now(),

    name: $("friendName").value.trim(),

    relation: $("friendRelation").value,

    role: $("friendRole").value.trim(),

    about: $("friendAbout").value.trim(),

    location: $("friendLocation").value.trim(),

    interest: $("friendInterest").value.trim()
  };

  currentUser.friends.unshift(friend);

  saveData();
  renderFriends();

  e.target.reset();
});

/* FRIEND SEARCH */

$("friendSearch").addEventListener("input", renderFriends);

/* DISPLAY FRIENDS */

function renderFriends() {
  const friends = currentUser.friends || [];

  const query =
    $("friendSearch").value.toLowerCase();

  const filtered = friends.filter((f) =>
    (
      f.name + " " +
      f.role + " " +
      f.relation + " " +
      f.interest
    ).toLowerCase().includes(query)
  );

  $("friendCount").textContent =
    friends.length + " " +
    (friends.length === 1 ? "friend" : "friends");

  $("listCount").textContent = friends.length;

  $("friendsList").innerHTML = filtered.map((f) => `
    <article class="friend-card">

      <button
        class="remove-friend"
        data-remove="${f.id}"
        aria-label="Remove ${escapeHTML(f.name)}"
      >×</button>

      <div class="friend-avatar">
        ${escapeHTML((f.name[0] || "?").toUpperCase())}
      </div>

      <h4>${escapeHTML(f.name)}</h4>

      <div class="friend-role">
        ${escapeHTML(f.relation)}
        ${f.role ? " · " + escapeHTML(f.role) : ""}
      </div>

      <p>
        ${escapeHTML(f.about || "A connection in your circle.")}
      </p>

      <div class="friend-meta">
        ${f.location ? "⌖ " + escapeHTML(f.location) : ""}
        ${f.interest ? " · ✧ " + escapeHTML(f.interest) : ""}
      </div>

    </article>
  `).join("");

  $("emptyFriends").classList.toggle(
    "hidden",
    filtered.length > 0
  );

  if (friends.length && !filtered.length) {
    $("emptyFriends").textContent =
      "No connections match your search.";
  } else {
    $("emptyFriends").textContent =
      "Your circle starts here. Add your first connection ✦";
  }

  $("friendsList")
    .querySelectorAll("[data-remove]")
    .forEach((btn) => {

      btn.addEventListener("click", () => {

        currentUser.friends =
          currentUser.friends.filter(
            (f) => String(f.id) !== btn.dataset.remove
          );

        saveData();
        renderFriends();
      });
    });
}

/* PREVENT HTML INJECTION IN FRIEND DETAILS */

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

/* LOGOUT */

$("logoutBtn").addEventListener("click", () => {

  currentUser = null;

  dashboardView.classList.add("hidden");
  loginView.classList.remove("hidden");

  $("topStatus").textContent =
    "Your space, your story";

  $("loginPassword").value = "";
});

/* FRIENDS SECTION BUTTON */

$("viewFriendsBtn").addEventListener("click", () => {

  $("friendsSection").scrollIntoView({
    behavior: "smooth"
  });

});
