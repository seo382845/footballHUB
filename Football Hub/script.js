// 경기 검색 및 결과 필터
function filterMatches() {
    const word = document.getElementById("matchSearch").value.trim().toLowerCase();
    const status = document.getElementById("matchStatus").value;
    const rows = document.querySelectorAll("tr[data-status]");
    let count = 0;
    for (const row of rows) {
        const show = row.textContent.toLowerCase().includes(word) &&
            (status === "all" || row.dataset.status === status);
        row.hidden = !show;
        if (show) count++;
    }
    document.getElementById("matchCount").textContent = "검색 결과: " + count + "경기";
}

// 체크박스로 선택한 관심 경기 또는 팀 표시
function showFavorites() {
    const checked = document.querySelectorAll(".favorite:checked");
    const names = [];
    for (const item of checked) {
        names.push(item.value);
    }
    document.getElementById("favoriteResult").textContent =
        names.length ? "선택한 항목: " + names.join(", ") : "선택한 항목이 없습니다.";
}

// 선수 기록 비교
function comparePlayers() {
    const type = document.getElementById("compareType").value;
    const saka = { goal: 8, assist: 7, xg: 7.1 };
    const mbappe = { goal: 11, assist: 3, xg: 10.8 };
    const winner = saka[type] > mbappe[type] ? "사카" : "음바페";
    const gap = Math.abs(saka[type] - mbappe[type]);
    document.getElementById("compareResult").textContent =
        winner + "의 기록이 " + Number(gap.toFixed(1)) + " 더 높습니다.";
}

// 버튼으로 포메이션 바꾸기
function changeFormation(team) {
    const players = document.querySelectorAll(".pitch .player");
    const arsenal = [[30,18,"LW"],[50,15,"ST"],[70,18,"RW"],[35,37,"CM"],[50,33,"CM"],[65,37,"CM"],[20,65,"LB"],[40,68,"CB"],[60,68,"CB"],[80,65,"RB"],[50,88,"GK"]];
    const chelsea = [[50,15,"ST"],[25,34,"LW"],[50,34,"AM"],[75,34,"RW"],[35,51,"DM"],[65,51,"DM"],[20,70,"LB"],[40,70,"CB"],[60,70,"CB"],[80,70,"RB"],[50,88,"GK"]];
    // 현재 선택된 포메이션 버튼 표시
    const buttons = document.querySelectorAll('button[onclick^="changeFormation"]');
    for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.getAttribute("onclick").includes(team)));
    }
    const positions = team === "arsenal" ? arsenal : chelsea;
    for (let i = 0; i < players.length; i++) {
        players[i].style.left = positions[i][0] + "%";
        players[i].style.top = positions[i][1] + "%";
        players[i].textContent = positions[i][2];
    }
    document.getElementById("formationTitle").textContent = team === "arsenal" ? "아스널 포메이션 (4-3-3)" : "첼시 포메이션 (4-2-3-1)";
}

// 자유게시판에 글 추가 (현재 화면에서만 유지)
function addPost(event) {
    event.preventDefault();
    const title = document.getElementById("postTitle");
    const name = document.getElementById("postName");
    if (!title.value.trim() || !name.value.trim()) {
        alert("제목과 작성자를 입력해주세요.");
        return;
    }
    const table = document.getElementById("freeBoard");
    const row = table.insertRow();
    row.insertCell().textContent = table.rows.length - 1;
    row.insertCell().textContent = title.value.trim();
    row.insertCell().textContent = name.value.trim();
    title.value = "";
    name.value = "";
    document.getElementById("postResult").textContent = "글이 등록되었습니다.";
}
