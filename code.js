const input = document.getElementById("inp");
const btn = document.getElementById("btn");
const profileContainer = document.getElementById("profile-container");
const listContainer = document.getElementById("list-container");

btn.addEventListener("click", getUser);

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getUser();
    }
});

function getUser() {

    let username = input.value.trim();

    if (username === "") {
        alert("Enter a GitHub Username");
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(res => res.json())
        .then(data => {

            if (data.message === "Not Found") {

                profileContainer.innerHTML = `
                    <div class="card">
                        <h2>User Not Found 😕</h2>
                    </div>
                `;

                listContainer.innerHTML = "";
                return;
            }

            let details = "";

            if (data.location)
                details += `<p>📍 ${data.location}</p>`;

            if (data.company)
                details += `<p>🏢 ${data.company}</p>`;

            if (data.blog)
                details += `<p>🌐 <a href="${data.blog}" target="_blank">${data.blog}</a></p>`;

            details += `<p>📅 Joined : ${new Date(data.created_at).toDateString()}</p>`;

            profileContainer.innerHTML = `

            <div class="card">

                <img src="${data.avatar_url}">

                <h2>${data.name || data.login}</h2>

                <h4>@${data.login}</h4>

                ${data.bio ? `<p class="bio">${data.bio}</p>` : ""}

                <div class="stats">

                    <div class="box" id="repoBox">
                        <h3>${data.public_repos}</h3>
                        <span>Repositories</span>
                    </div>

                    <div class="box" id="followersBox">
                        <h3>${data.followers}</h3>
                        <span>Followers</span>
                    </div>

                    <div class="box" id="followingBox">
                        <h3>${data.following}</h3>
                        <span>Following</span>
                    </div>

                </div>

                <div class="details">

                    ${details}

                </div>

                <a href="${data.html_url}"
                   target="_blank"
                   class="profile">

                   Visit GitHub

                </a>

            </div>

            `;

            document.getElementById("followersBox")
                .addEventListener("click", () => showFollowers(username));

            document.getElementById("followingBox")
                .addEventListener("click", () => showFollowing(username));

            document.getElementById("repoBox")
                .addEventListener("click", () => showRepos(username));

        });

}

/* ==========================
        FOLLOWERS
========================== */

function showFollowers(username) {

    fetch(`https://api.github.com/users/${username}/followers`)
        .then(res => res.json())
        .then(data => {

            let html = `<h2>Followers</h2>`;

            if (data.length === 0) {
                html += `<p style="text-align:center;">No Followers</p>`;
            }

            data.forEach(user => {

                html += `

                <div class="user">

                    <img src="${user.avatar_url}">

                    <div>

                        <h3>${user.login}</h3>

                        <a href="${user.html_url}" target="_blank">
                            View Profile
                        </a>

                    </div>

                </div>

                `;

            });

            listContainer.innerHTML = html;

        });

}

/* ==========================
        FOLLOWING
========================== */

function showFollowing(username) {

    fetch(`https://api.github.com/users/${username}/following`)
        .then(res => res.json())
        .then(data => {

            let html = `<h2>Following</h2>`;

            if (data.length === 0) {
                html += `<p style="text-align:center;">Not Following Anyone</p>`;
            }

            data.forEach(user => {

                html += `

                <div class="user">

                    <img src="${user.avatar_url}">

                    <div>

                        <h3>${user.login}</h3>

                        <a href="${user.html_url}" target="_blank">
                            View Profile
                        </a>

                    </div>

                </div>

                `;

            });

            listContainer.innerHTML = html;

        });

}

/* ==========================
      REPOSITORIES
========================== */

function showRepos(username) {

    fetch(`https://api.github.com/users/${username}/repos`)
        .then(res => res.json())
        .then(data => {

            let html = `<h2>Repositories</h2>`;

            if (data.length === 0) {
                html += `<p style="text-align:center;">No Repositories</p>`;
            }

            data.forEach(repo => {

                html += `

                <div class="user">

                    <div style="width:100%">

                        <h3>${repo.name}</h3>

                        <p>⭐ Stars : ${repo.stargazers_count}</p>

                        <p>🍴 Forks : ${repo.forks_count}</p>

                        <p>💻 Language : ${repo.language || "Not Specified"}</p>

                        <a href="${repo.html_url}" target="_blank">
                            Open Repository
                        </a>

                    </div>

                </div>

                `;

            });

            listContainer.innerHTML = html;

        });

}