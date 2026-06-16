/* ==========================================================================
   CineSuggest Core Application Logic
   ========================================================================== */

// --- Movie Database (5 movies per genre, total 30 movies) ---
const MOVIE_DATABASE = {
  action: [
    {
      id: "act_1",
      title: "매드맥스: 분노의 도로",
      genre: "액션",
      plot: "핵전쟁으로 멸망한 22세기, 물과 기름을 차지한 독재자 임모탄 조에 맞서 싸우는 로드 워리어들의 사투.",
      reason: "한순간도 눈을 뗄 수 없는 아드레날린 폭발 액션과 강렬한 차량 추격신이 당신의 심장을 뛰게 할 것입니다."
    },
    {
      id: "act_2",
      title: "존 윅 (John Wick)",
      genre: "액션",
      plot: "은퇴한 전설적인 킬러 존 윅이 그의 유일한 낙이었던 강아지를 잃고 복수를 시작하는 이야기.",
      reason: "세련되고 깔끔한 총기 액션(건푸)과 키아누 리브스의 카리스마 넘치는 액션 스타일을 맛볼 수 있습니다."
    },
    {
      id: "act_3",
      title: "다크 나이트 (The Dark Knight)",
      genre: "액션",
      plot: "고담시를 파괴하려는 광기 어린 조커와 이를 막으려는 어둠의 기사 배트맨의 최후의 대결.",
      reason: "단순한 영웅물을 넘어 선과 악에 대한 깊은 철학적 메시지와 눈을 뗄 수 없는 추격 액션이 압권입니다."
    },
    {
      id: "act_4",
      title: "글래디에이터 (Gladiator)",
      genre: "액션",
      plot: "황제의 질투로 가족과 명예를 모두 잃고 노예 검투사로 전락한 로마 장군 막시무스의 처절한 복수극.",
      reason: "웅장한 콜로세움을 배경으로 한 격렬한 검투 액션과 명예를 지키려는 사나이의 감동적인 서사가 가득합니다."
    },
    {
      id: "act_5",
      title: "미션 임파서블: 폴아웃",
      genre: "액션",
      plot: "스파이 기관 IMF의 에단 헌트가 테러 조직의 핵무기 위협을 저지하기 위해 목숨을 건 불가능한 미션을 수행합니다.",
      reason: "톰 크루즈가 직접 소화한 헬기 추격, 스카이다이빙 등 대역 없는 리얼 스턴트 액션의 극치를 감상할 수 있습니다."
    }
  ],
  romance: [
    {
      id: "rom_1",
      title: "어바웃 타임 (About Time)",
      genre: "로맨스",
      plot: "가문의 비밀인 시간 여행 능력을 알게 된 주인공 팀이 첫눈에 반한 메리와의 사랑을 이루기 위해 시간을 돌리며 겪는 이야기.",
      reason: "달콤한 로맨스뿐만 아니라 시간의 소중함과 매일의 일상이 주는 따뜻한 감동을 선사합니다."
    },
    {
      id: "rom_2",
      title: "라라랜드 (La La Land)",
      genre: "로맨스",
      plot: "꿈을 좇는 재즈 피아니스트 세바스찬과 배우 지망생 미아가 만나 서로의 사랑과 꿈을 키워가는 마법 같은 이야기.",
      reason: "아름다운 색채와 재즈 선율, 씁쓸하면서도 찬란한 청춘의 사랑 이야기를 화려한 뮤지컬 형식으로 그려냈습니다."
    },
    {
      id: "rom_3",
      title: "노트북 (The Notebook)",
      genre: "로맨스",
      plot: "17살의 풋풋한 첫사랑으로 만난 노아와 앨리가 현실의 장벽을 넘어 평생 동안 이어가는 기적 같은 사랑 이야기.",
      reason: "한 사람만을 평생 동안 일편단심으로 사랑하는 진정한 사랑의 가치와 애절함이 가슴 깊은 울림을 줍니다."
    },
    {
      id: "rom_4",
      title: "비포 선라이즈 (Before Sunrise)",
      genre: "로맨스",
      plot: "유럽 여행 중 기차에서 우연히 만난 제시와 셀린느가 빈에서 내려 하루 동안 대화를 나누며 사랑에 빠지는 이야기.",
      reason: "화려한 사건 없이 오직 두 사람의 지적이고 솔직한 대화만으로 사랑이 싹트는 과정을 가장 로맨틱하게 묘사했습니다."
    },
    {
      id: "rom_5",
      title: "클래식 (The Classic)",
      genre: "로맨스",
      plot: "엄마의 옛 편지를 통해 엄마의 애틋한 첫사랑 이야기와 자신의 현재 사랑이 평행이론처럼 이어지는 감성 멜로.",
      reason: "비 내리는 거리, 아름다운 OST와 함께 한국 멜로 영화 특유의 서정적이고 아련한 첫사랑의 감정을 완벽히 자극합니다."
    }
  ],
  comedy: [
    {
      id: "com_1",
      title: "극한직업",
      genre: "코미디",
      plot: "해체 위기의 마약반 형사 5인방이 범죄조직을 소탕하기 위해 위장 창업한 치킨집이 전국 맛집으로 입소문 나며 벌어지는 소동.",
      reason: "쉴 새 없이 터지는 말장난과 배우들의 완벽한 코믹 티키타카가 스트레스를 단번에 날려줄 것입니다."
    },
    {
      id: "com_2",
      title: "청년경찰",
      genre: "코미디",
      plot: "현장 경험이라곤 전무한 경찰대생 기준과 희열이 눈앞에서 납치 사건을 목격하고 직접 수사에 착수하며 벌어지는 코믹 액션.",
      reason: "박서준과 강하늘의 풋풋하고 유쾌한 브로맨스 케미와 패기 넘치는 코믹 수사 과정이 큰 웃음을 선사합니다."
    },
    {
      id: "com_3",
      title: "행오버 (The Hangover)",
      genre: "코미디",
      plot: "결혼식을 앞두고 라스베이거스로 총각파티를 떠난 세 친구가 필름이 끊긴 후 사라진 신랑을 찾기 위해 고군분투하는 대소동.",
      reason: "황당하고 예측 불허한 막장 상황 속에서 단서를 찾아가는 미스터리 코미디의 진수를 느낄 수 있습니다."
    },
    {
      id: "com_4",
      title: "라이어 라이어 (Liar Liar)",
      genre: "코미디",
      plot: "오직 거짓말로 성공 가도를 달리던 변호사가 아들의 생일 소원으로 인해 하루 동안 전혀 거짓말을 못 하게 되며 겪는 좌충우돌.",
      reason: "짐 캐리의 전성기 시절 슬랩스틱 연기와 안면 묘사의 정수를 보여주며, 가족애의 따뜻한 교훈도 함께 줍니다."
    },
    {
      id: "com_5",
      title: "7번방의 선물",
      genre: "코미디",
      plot: "6살 지능의 딸바보 용구가 억울하게 누명을 쓰고 교도소 7번방에 수감되자, 방장과 수감자들이 딸 예승이를 교도소로 밀반입하는 이야기.",
      reason: "눈물겨운 부성애와 교도소 동기들의 엉뚱하고 따뜻한 유머가 어우러져 웃음과 눈물을 동시에 자아냅니다."
    }
  ],
  horror: [
    {
      id: "hor_1",
      title: "컨저링 (The Conjuring)",
      genre: "공포",
      plot: "1971년 로드아일랜드의 한 농가로 이사 간 페론 가족이 겪는 기이한 초자연 현상을 해결하기 위해 워렌 부부가 나서며 벌어지는 실화 바탕 이야기.",
      reason: "깜짝 놀라게 하는 기법(점프 스케어)을 남발하지 않고도 팽팽한 긴장감과 숨 막히는 공포 분위기만으로 극강의 스릴을 줍니다."
    },
    {
      id: "hor_2",
      title: "겟 아웃 (Get Out)",
      genre: "공포",
      plot: "흑인 청년 크리스가 백인 여자친구의 부모님 집에 초대받으면서 겪게 되는 기괴하고 미스터리한 일들을 다룬 스릴러.",
      reason: "인종 차별이라는 사회적 메시지를 세련된 공포와 기발한 미스터리 형식으로 풀어내 몰입감을 극대화합니다."
    },
    {
      id: "hor_3",
      title: "장화, 홍련",
      genre: "공포",
      plot: "아름답고 기괴한 외딴 시골집에 돌아온 자매 수미와 수연이 신경질적인 새엄마와 살며 겪는 집안 내의 기이한 사건과 비밀.",
      reason: "한국 공포 영화 역사상 가장 아름다운 영상미와 슬프고도 충격적인 반전, 그리고 서늘한 공포감이 조화를 이룹니다."
    },
    {
      id: "hor_4",
      title: "그것 (It)",
      genre: "공포",
      plot: "빨간 풍선을 든 광대 페니와이즈가 마을의 아이들을 차례대로 납치하자, 아웃사이더 아이들이 모여 공포의 실체에 맞서는 이야기.",
      reason: "성장 소설 같은 감동과 기괴하고 시각적인 괴물 광대의 공포가 결합하여 독특하고 강렬한 스릴을 선사합니다."
    },
    {
      id: "hor_5",
      title: "유전 (Hereditary)",
      genre: "공포",
      plot: "할머니의 죽음으로부터 시작된 기이한 징조들로 인해 집안 전체가 서서히 광기에 사로잡히고 파멸해가는 가족의 비극.",
      reason: "벗어날 수 없는 운명적인 공포와 배우들의 소름 끼치는 열연이 감상 후에도 오랫동안 머릿속을 맴돌게 만듭니다."
    }
  ],
  animation: [
    {
      id: "ani_1",
      title: "너의 이름은. (Your Name.)",
      genre: "애니메이션",
      plot: "도쿄에 사는 소년 타키와 시골에 사는 소녀 미츠하가 서로 몸이 뒤바뀌는 신기한 현상을 겪으며 서로를 찾아 나서는 기적 같은 이야기.",
      reason: "신카이 마코토 감독 특유의 황홀할 정도로 아름다운 작화와 가슴을 울리는 OST, 그리고 시공간을 초월한 감동적인 로맨스가 돋보입니다."
    },
    {
      id: "ani_2",
      title: "코코 (Coco)",
      genre: "애니메이션",
      plot: "음악이 금지된 집안의 소년 미구엘이 전설적인 음악가의 기타에 손을 댔다가 우연히 '죽은 자들의 세상'에 들어가며 겪는 모험.",
      reason: "화려하고 형형색색의 사후 세계 비주얼과 가족 간의 사랑을 노래하는 감동적인 멜로디가 어른과 아이 모두에게 감동을 줍니다."
    },
    {
      id: "ani_3",
      title: "센과 치히로의 행방불명",
      genre: "애니메이션",
      plot: "신들의 세계로 잘못 들어간 소녀 치히로가 돼지로 변한 부모님을 구하고 현실 세계로 돌아가기 위해 온천장에서 일하며 벌어지는 이야기.",
      reason: "지브리 스튜디오의 상상력의 정점을 보여주는 환상적인 모험극으로, 아름다운 영상미와 깊이 있는 상징이 가득합니다."
    },
    {
      id: "ani_4",
      title: "인사이드 아웃 (Inside Out)",
      genre: "애니메이션",
      plot: "머릿속 '감정 컨트롤 본부'에서 일하는 기쁨, 슬픔, 까칠, 소심, 버럭의 다섯 감정이 겪는 주인공 라일리의 행복을 지키기 위한 대모험.",
      reason: "내 감정 하나하나가 얼마나 소중한지를 기발한 상상력으로 풀어내어, 지친 마음에 따뜻한 위로를 전해 줍니다."
    },
    {
      id: "ani_5",
      title: "스파이더맨: 뉴 유니버스",
      genre: "애니메이션",
      plot: "뉴욕의 평범한 고등학생 마일스가 방사능 거미에 물린 뒤, 차원 이동으로 나타난 다른 세계의 스파이더맨들과 힘을 합쳐 뉴욕을 구하는 이야기.",
      reason: "마치 코믹북이 살아 움직이는 듯한 혁신적인 3D 애니메이션 연출과 짜릿한 힙합 사운드트랙이 눈과 귀를 매료시킵니다."
    }
  ],
  sf: [
    {
      id: "sf_1",
      title: "인터스텔라 (Interstellar)",
      genre: "SF",
      plot: "환경 파괴로 인류 멸망 위기에 처한 지구를 대신할 새로운 터전을 찾기 위해 블랙홀과 우주로 여행을 떠나는 탐험가들의 이야기.",
      reason: "실제 우주 물리학을 기반으로 한 압도적인 우주 비주얼과, 시공간마저 뛰어넘는 위대한 가족애의 감동이 공존합니다."
    },
    {
      id: "sf_2",
      title: "인셉션 (Inception)",
      genre: "SF",
      plot: "타인의 꿈속에 침투하여 생각의 씨앗을 심고 도망치는 불법 해킹 작전을 수행하는 특수 보안 요원들의 숨 막히는 두뇌 싸움.",
      reason: "꿈속의 꿈이라는 기발한 다층 구조 설계와 건물들이 뒤집히는 무중력 액션 등 상상력의 경계를 넓힌 SF 걸작입니다."
    },
    {
      id: "sf_3",
      title: "매트릭스 (The Matrix)",
      genre: "SF",
      plot: "평범한 회사원이었던 네오가 인공지능 컴퓨터에 의해 지배당하는 인류의 가상 현실 '매트릭스'의 진실을 알고 이에 대항하는 이야기.",
      reason: "세련된 세기말 분위기와 날아오는 총알을 피하는 전설적인 슬로모션 액션, 그리고 철학적 사유가 완벽한 조화를 이룹니다."
    },
    {
      id: "sf_4",
      title: "아바타: 물의 길 (Avatar: The Way of Water)",
      genre: "SF",
      plot: "지구인들의 위협을 피해 바다 부족 멧카이나로 도망친 설리 가족이 그곳의 자연과 동화되고 침략자들에 맞서 싸우는 해양 SF 대서사시.",
      reason: "바닷속 생태계를 그대로 옮겨놓은 듯한 경이롭고 생생한 3D 그래픽 비주얼과 심해의 경외감을 선사합니다."
    },
    {
      id: "sf_5",
      title: "듄 (Dune)",
      genre: "SF",
      plot: "우주에서 가장 비싼 자원인 '스파이스'의 유일한 생산지 아라키스 행성을 둘러싼 가문들의 암투와 가문의 운명을 짊어진 후계자 폴의 모험.",
      reason: "장엄한 사막 행성의 압도적인 스케일과 한스 짐버의 묵직한 사운드, 그리고 대서사극다운 웅장한 세계관에 빠져들게 됩니다."
    }
  ]
};

// --- Application State ---
const state = {
  username: "",
  selectedGenre: "",
  currentMovie: null,
  favorites: [], // Saved movie objects
  recommendedHistory: {} // Tracks recommended movie IDs by genre to avoid duplicate recommendations: { [genre]: [] }
};

// --- DOM Elements ---
const DOM = {
  // Screens
  welcomeScreen: document.getElementById("welcome-screen"),
  genreScreen: document.getElementById("genre-screen"),
  recommendScreen: document.getElementById("recommend-screen"),
  endScreen: document.getElementById("end-screen"),
  
  // Welcome Screen Inputs
  usernameInput: document.getElementById("username-input"),
  startBtn: document.getElementById("start-btn"),
  
  // Genre Screen Elements
  userGreetingName: document.getElementById("user-greeting-name"),
  genreCards: document.querySelectorAll(".genre-card"),
  favCount: document.getElementById("fav-count"),
  btnGoFavorites: document.getElementById("btn-go-favorites"),
  
  // Recommend Screen Elements
  movieGenreBadge: document.getElementById("movie-genre-badge"),
  movieTitle: document.getElementById("movie-title"),
  moviePlot: document.getElementById("movie-plot"),
  movieReason: document.getElementById("movie-reason"),
  btnSatisfySave: document.getElementById("btn-satisfy-save"),
  btnUnsatisfyRetry: document.getElementById("btn-unsatisfy-retry"),
  btnChangeGenre: document.getElementById("btn-change-genre"),
  btnFinishProgram: document.getElementById("btn-finish-program"),
  
  // End Screen Elements
  userFinalName: document.getElementById("user-final-name"),
  favoritesListContainer: document.getElementById("favorites-list-container"),
  btnRestart: document.getElementById("btn-restart")
};

// --- Helper Functions ---

// Switch active view screens
function showScreen(screen) {
  document.querySelectorAll(".view-screen").forEach(s => {
    s.classList.remove("active");
  });
  screen.classList.add("active");
  
  // Scroll to top of the card
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load session state from localStorage if available
function loadStateFromStorage() {
  const savedUsername = localStorage.getItem("cinesuggest_username");
  const savedFavorites = localStorage.getItem("cinesuggest_favorites");
  
  if (savedUsername) {
    state.username = savedUsername;
    DOM.usernameInput.value = savedUsername;
    DOM.startBtn.disabled = false;
  }
  
  if (savedFavorites) {
    state.favorites = JSON.parse(savedFavorites);
    updateFavoritesUI();
  }
}

// Save favorites to localStorage
function saveFavoritesToStorage() {
  localStorage.setItem("cinesuggest_favorites", JSON.stringify(state.favorites));
}

// Update Favorite-related elements in UI
function updateFavoritesUI() {
  const count = state.favorites.length;
  DOM.favCount.textContent = count;
  DOM.btnGoFavorites.disabled = count === 0;
}

// Check if current movie is already in favorites
function isCurrentMovieFavorited() {
  if (!state.currentMovie) return false;
  return state.favorites.some(movie => movie.id === state.currentMovie.id);
}

// Render dynamic Favorite Button state
function updateFavoriteButtonState() {
  if (isCurrentMovieFavorited()) {
    DOM.btnSatisfySave.innerHTML = `<span>❤️ 즐겨찾기 저장 완료!</span>`;
    DOM.btnSatisfySave.style.background = "linear-gradient(135deg, #059669 0%, #064e3b 100%)";
  } else {
    DOM.btnSatisfySave.innerHTML = `<span>😍 만족해요! (즐겨찾기 저장)</span>`;
    DOM.btnSatisfySave.style.background = ""; // Falls back to default CSS
  }
}

// Pick a random movie based on genre, preventing duplicate suggestions in session
function recommendMovie(genreKey) {
  const movies = MOVIE_DATABASE[genreKey];
  if (!movies) return;
  
  // Initialize history for genre if not exists
  if (!state.recommendedHistory[genreKey]) {
    state.recommendedHistory[genreKey] = [];
  }
  
  // Filter out movies that have already been recommended in this session
  let availableMovies = movies.filter(movie => !state.recommendedHistory[genreKey].includes(movie.id));
  
  // If all movies have been shown, reset history for this genre and notify user (soft reset)
  if (availableMovies.length === 0) {
    state.recommendedHistory[genreKey] = [];
    availableMovies = movies;
    
    // Custom soft notification inside movie card
    console.log("모든 영화를 추천해 드려 목록을 초기화합니다.");
  }
  
  // Pick random movie
  const randomIndex = Math.floor(Math.random() * availableMovies.length);
  const chosenMovie = availableMovies[randomIndex];
  
  // Save to state
  state.currentMovie = chosenMovie;
  state.recommendedHistory[genreKey].push(chosenMovie.id);
  
  // Update Recommend View Elements
  DOM.movieGenreBadge.textContent = chosenMovie.genre;
  DOM.movieTitle.textContent = chosenMovie.title;
  DOM.moviePlot.textContent = chosenMovie.plot;
  DOM.movieReason.textContent = chosenMovie.reason;
  
  // Reset satisfaction button UI
  updateFavoriteButtonState();
  
  // Transition screen
  showScreen(DOM.recommendScreen);
}

// Render the favorites list in End Screen
function renderFavoritesList() {
  DOM.favoritesListContainer.innerHTML = "";
  
  if (state.favorites.length === 0) {
    DOM.favoritesListContainer.innerHTML = `
      <div class="empty-favorites">
        <span class="empty-fav-icon">🍿</span>
        <p>아직 저장된 즐겨찾기 영화가 없습니다.</p>
        <p style="font-size: 0.8rem; color: var(--color-text-muted);">추천 화면에서 만족스러운 영화를 저장해 보세요!</p>
      </div>
    `;
    return;
  }
  
  state.favorites.forEach(movie => {
    const item = document.createElement("div");
    item.className = "favorite-item";
    item.dataset.id = movie.id;
    
    item.innerHTML = `
      <div class="fav-item-info">
        <div class="fav-item-meta">
          <span class="fav-item-title">${movie.title}</span>
          <span class="fav-item-genre">${movie.genre}</span>
        </div>
        <p class="fav-item-plot">${movie.plot}</p>
      </div>
      <button type="button" class="btn-remove-fav" aria-label="즐겨찾기 삭제">
        🗑️
      </button>
    `;
    
    // Add delete event listener
    item.querySelector(".btn-remove-fav").addEventListener("click", () => {
      removeFavorite(movie.id);
    });
    
    DOM.favoritesListContainer.appendChild(item);
  });
}

// Remove movie from favorites
function removeFavorite(movieId) {
  state.favorites = state.favorites.filter(movie => movie.id !== movieId);
  saveFavoritesToStorage();
  updateFavoritesUI();
  
  // If we are on the end screen, re-render
  if (DOM.endScreen.classList.contains("active")) {
    renderFavoritesList();
  }
}

// Add movie to favorites
function addFavorite() {
  if (!state.currentMovie) return;
  
  if (!isCurrentMovieFavorited()) {
    state.favorites.push(state.currentMovie);
    saveFavoritesToStorage();
    updateFavoritesUI();
    updateFavoriteButtonState();
  }
}

// Reset entire session and storage
function clearAllSession() {
  state.username = "";
  state.selectedGenre = "";
  state.currentMovie = null;
  state.favorites = [];
  state.recommendedHistory = {};
  
  localStorage.removeItem("cinesuggest_username");
  localStorage.removeItem("cinesuggest_favorites");
  
  DOM.usernameInput.value = "";
  DOM.startBtn.disabled = true;
  updateFavoritesUI();
}

// --- Event Listeners ---

// 1. Username input change listener to enable/disable start button
DOM.usernameInput.addEventListener("input", (e) => {
  const val = e.target.value.trim();
  DOM.startBtn.disabled = val.length === 0;
});

// 2. Start button click - transition to genre selection
DOM.startBtn.addEventListener("click", () => {
  const name = DOM.usernameInput.value.trim();
  if (name.length === 0) return;
  
  state.username = name;
  localStorage.setItem("cinesuggest_username", name);
  
  // Set greetings
  DOM.userGreetingName.textContent = name;
  DOM.userFinalName.textContent = name;
  
  // Go to genre screen
  showScreen(DOM.genreScreen);
});

// 3. Genre card click - trigger random recommendation
DOM.genreCards.forEach(card => {
  card.addEventListener("click", () => {
    const genre = card.dataset.genre;
    if (!genre) return;
    
    state.selectedGenre = genre;
    recommendMovie(genre);
  });
});

// 4. Recommend screen satisfaction - save to favorites
DOM.btnSatisfySave.addEventListener("click", () => {
  if (isCurrentMovieFavorited()) {
    // If already saved, clicking it toggles/removes it
    removeFavorite(state.currentMovie.id);
    updateFavoriteButtonState();
  } else {
    // Save to favorites
    addFavorite();
  }
});

// 5. Recommend screen unsatisfaction - retry (recommend another)
DOM.btnUnsatisfyRetry.addEventListener("click", () => {
  if (state.selectedGenre) {
    recommendMovie(state.selectedGenre);
  }
});

// 6. Navigation - Go back to genre select
DOM.btnChangeGenre.addEventListener("click", () => {
  showScreen(DOM.genreScreen);
});

// 7. Navigation - View favorites directly from genre selection
DOM.btnGoFavorites.addEventListener("click", () => {
  DOM.userFinalName.textContent = state.username || "사용자";
  renderFavoritesList();
  showScreen(DOM.endScreen);
});

// 8. Navigation - Finish program, show favorites summary
DOM.btnFinishProgram.addEventListener("click", () => {
  renderFavoritesList();
  showScreen(DOM.endScreen);
});

// 9. Restart button - clear and return to start
DOM.btnRestart.addEventListener("click", () => {
  clearAllSession();
  showScreen(DOM.welcomeScreen);
});

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromStorage();
  
  // If username was restored from localStorage, skip welcome screen
  if (state.username) {
    DOM.userGreetingName.textContent = state.username;
    DOM.userFinalName.textContent = state.username;
    showScreen(DOM.genreScreen);
  } else {
    showScreen(DOM.welcomeScreen);
  }
});
