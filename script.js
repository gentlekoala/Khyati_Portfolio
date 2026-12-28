
const $ = id => document.getElementById(id);

let currentUser = null;

function getKey(email) {
    return "portfolio_" + email.toLowerCase();
}

function saveData() {
    localStorage.setItem(
        getKey(currentUser.email),
        JSON.stringify(currentUser)
    );
}

/* LOGIN */

$("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = $("loginEmail").value.trim();
    const password = $("loginPassword").value;
    const key = getKey(email);

    let saved = localStorage.getItem(key);

    if (saved) {
        currentUser = JSON.parse(saved);

        if (currentUser.password !== password) {
            $("loginMessage").textContent = "Incorrect password!";
            currentUser = null;
            return;
        }
    } else {
        currentUser = {
            name: $("loginName").value,
            email: email,
            password: password,

            profile: {
                fullName: "Khyati Shrivastava",
                about: "I am a CSE student interested in technology and creative projects.",
                education: "B.Tech CSE Student",
                skills: "AI, Python, Web Development",
                location: "Indore, India"
            },

            friends: []
        };

        saveData();
    }

    $("loginPage").classList.add("hidden");
    $("dashboard").classList.remove("hidden");

    $("welcomeName").textContent =
        currentUser.profile.fullName.split(" ")[0];

    $("topText").textContent = "My Dashboard";

    loadProfile();
    showFriends();
});

/* PROFILE */

function loadProfile() {
    const p = currentUser.profile;

    $("fullName").value = p.fullName;
    $("aboutMe").value = p.about;
    $("education").value = p.education;
    $("skills").value = p.skills;
    $("location").value = p.location;

    updateProfile();
}

$("profileForm").addEventListener("submit", function(e) {
    e.preventDefault();

    currentUser.profile = {
        fullName: $("fullName").value,
        about: $("aboutMe").value,
        education: $("education").value,
        skills: $("skills").value,
        location: $("location").value
    };

    saveData();
    updateProfile();

    $("profileMessage").textContent = "Profile saved successfully!";
});

function updateProfile() {
    const p = currentUser.profile;

    $("displayName").textContent = p.fullName;
    $("displayEducation").textContent = p.education;
    $("displayAbout").textContent = p.about;
    $("displaySkills").textContent = p.skills;
    $("displayLocation").textContent = p.location;

    $("avatar").textContent = p.fullName.charAt(0).toUpperCase();

    $("welcomeName").textContent = p.fullName.split(" ")[0];

    $("myInterest").textContent = p.skills;
}

/* ADD FRIEND */

$("friendForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const friend = {
        id: Date.now(),
        name: $("friendName").value,
        relation: $("friendRelation").value,
        role: $("friendRole").value,
        about: $("friendAbout").value,
        interest: $("friendInterest").value
    };

    currentUser.friends.push(friend);

    saveData();
    showFriends();

    $("friendForm").reset();
});

/* DISPLAY FRIENDS */

function showFriends() {
    const list = $("friendsList");

    list.innerHTML = "";

    const friends = currentUser.friends || [];

    $("friendCount").textContent =
        friends.length + " Friends";

    $("emptyMessage").style.display =
        friends.length === 0 ? "block" : "none";

    friends.forEach(friend => {

        const card = document.createElement("div");

        card.className = "friend-card";

        card.innerHTML = `
            <h3>${escapeHTML(friend.name)}</h3>
            <p>${escapeHTML(friend.relation)}</p>
            <p>${escapeHTML(friend.role)}</p>
            <p>${escapeHTML(friend.about)}</p>
            <p>${escapeHTML(friend.interest)}</p>
            <button data-id="${friend.id}">Remove Friend</button>
        `;

        list.appendChild(card);

        card.querySelector("button").addEventListener("click", function() {
            currentUser.friends =
                currentUser.friends.filter(
                    f => f.id !== friend.id
                );

            saveData();
            showFriends();
        });
    });
}

/* SEARCH FRIENDS */

$("friendSearch").addEventListener("input", function() {

    const query = this.value.toLowerCase();

    document.querySelectorAll(".friend-card").forEach(card => {

        card.style.display =
            card.textContent.toLowerCase().includes(query)
                ? "block"
                : "none";
    });
});

/* HTML SAFETY */

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

/* LOGOUT */

$("logoutBtn").addEventListener("click", function() {

    currentUser = null;

    $("dashboard").classList.add("hidden");
    $("loginPage").classList.remove("hidden");

    $("loginPassword").value = "";
    $("loginMessage").textContent = "";

    $("topText").textContent = "My personal website";
});
