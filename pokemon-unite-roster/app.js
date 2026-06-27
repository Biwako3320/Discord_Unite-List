const pokemonCatalog = {
  1: { name: "ピカチュウ", role: "アタック" },
  2: { name: "リザードン", role: "バランス" },
  3: { name: "カビゴン", role: "ディフェンス" },
  4: { name: "イワパレス", role: "ディフェンス" },
  5: { name: "ゲッコウガ", role: "アタック" },
  6: { name: "ルカリオ", role: "バランス" },
  7: { name: "フシギバナ", role: "アタック" },
  8: { name: "ファイアロー", role: "スピード" },
  9: { name: "ワタシラガ", role: "サポート" },
  10: { name: "バリヤード", role: "サポート" },
  11: { name: "ゼラオラ", role: "スピード" },
  12: { name: "エースバーン", role: "アタック" },
  13: { name: "ゲンガー", role: "スピード" },
  14: { name: "アローラキュウコン", role: "アタック" },
  15: { name: "カイリキー", role: "バランス" },
  16: { name: "ウッウ", role: "アタック" },
  17: { name: "プクリン", role: "サポート" },
  18: { name: "ヤドラン", role: "ディフェンス" },
  19: { name: "アブソル", role: "スピード" },
  20: { name: "ガブリアス", role: "バランス" },
  21: { name: "サーナイト", role: "アタック" },
  22: { name: "ハピナス", role: "サポート" },
  23: { name: "カメックス", role: "ディフェンス" },
  24: { name: "マンムー", role: "ディフェンス" },
  25: { name: "ニンフィア", role: "アタック" },
  26: { name: "ヨクバリス", role: "ディフェンス" },
  27: { name: "ジュナイパー", role: "アタック" },
  28: { name: "アマージョ", role: "バランス" },
  29: { name: "カイリュー", role: "バランス" },
  30: { name: "オーロット", role: "ディフェンス" },
  31: { name: "ギルガルド", role: "バランス" },
  32: { name: "フーパ", role: "サポート" },
  33: { name: "ジュラルドン", role: "アタック" },
  34: { name: "マリルリ", role: "バランス" },
  35: { name: "エーフィ", role: "アタック" },
  36: { name: "マフォクシー", role: "アタック" },
  37: { name: "グレイシア", role: "アタック" },
  38: { name: "バンギラス", role: "バランス" },
  39: { name: "ミュウ", role: "アタック" },
  40: { name: "ドードリオ", role: "スピード" },
  41: { name: "ハッサム", role: "バランス" },
  42: { name: "ストライク", role: "バランス" },
  43: { name: "ピクシー", role: "サポート" },
  44: { name: "ゾロアーク", role: "スピード" },
  45: { name: "ヤミラミ", role: "サポート" },
  46: { name: "ウーラオス", role: "バランス" },
  47: { name: "ドラパルト", role: "アタック" },
  48: { name: "キュワワー", role: "サポート" },
  49: { name: "ザシアン", role: "バランス" },
  50: { name: "ヌメルゴン", role: "ディフェンス" },
  51: { name: "ラプラス", role: "ディフェンス" },
  52: { name: "シャンデラ", role: "アタック" },
  53: { name: "ブラッキー", role: "ディフェンス" },
  54: { name: "リーフィア", role: "スピード" },
  55: { name: "インテレオン", role: "アタック" },
  56: { name: "ミュウツーX", role: "バランス" },
  57: { name: "ミュウツーY", role: "アタック" },
  58: { name: "バシャーモ", role: "バランス" },
  59: { name: "ミミッキュ", role: "バランス" },
  60: { name: "マスカーニャ", role: "スピード" },
  61: { name: "メタグロス", role: "バランス" },
  62: { name: "ギャラドス", role: "バランス" },
  63: { name: "ミライドン", role: "アタック" },
  64: { name: "タイレーツ", role: "バランス" },
  65: { name: "ソウブレイズ", role: "バランス" },
  66: { name: "ホウオウ", role: "ディフェンス" },
  67: { name: "グレンアルマ", role: "アタック" },
  68: { name: "ダークライ", role: "スピード" },
  69: { name: "コダック", role: "サポート" },
  70: { name: "デカヌチャン", role: "バランス" },
  71: { name: "ガラルギャロップ", role: "スピード" },
  72: { name: "スイクン", role: "バランス" },
  73: { name: "アローラライチュウ", role: "アタック" },
  74: { name: "マホイップ", role: "サポート" },
  75: { name: "ラティオス", role: "アタック" },
  76: { name: "ラティアス", role: "サポート" },
  77: { name: "パーモット", role: "バランス" },
  78: { name: "エンペルト", role: "バランス" },
  79: { name: "メガルカリオ", role: "バランス" },
  80: { name: "メガリザードンX", role: "バランス" },
  81: { name: "ダダリン", role: "バランス" },
  82: { name: "シャワーズ", role: "ディフェンス" },
  83: { name: "メガギャラドス", role: "バランス" },
  84: { name: "メガリザードンY", role: "バランス" },
  85: { name: "ニャース", role: "スピード" },
  86: { name: "ネギガナイト", role: "バランス" },
  87: { name: "サンダー", role: "アタック" },
  88: { name: "ファイヤー", role: "バランス" },
  89: { name: "フリーザー", role: "ディフェンス" },
  90: { name: "バクフーン", role: "アタック" },
  91: { name: "オーダイル", role: "バランス" },
  92: { name: "メガニウム", role: "サポート" },
  93: { name: "ラウドボーン", role: "アタック" },
  94: { name: "ウェーニバル", role: "バランス" },
  95: { name: "", role: "" },
  96: { name: "", role: "" },
  97: { name: "", role: "" },
  98: { name: "", role: "" },
  99: { name: "", role: "" },
  100: { name: "", role: "" },
  101: { name: "", role: "" },
  102: { name: "", role: "" },
  103: { name: "", role: "" },
  104: { name: "", role: "" },
  105: { name: "", role: "" },
  106: { name: "", role: "" },
  107: { name: "", role: "" },
  108: { name: "", role: "" },
  109: { name: "", role: "" },
  110: { name: "", role: "" },
  111: { name: "", role: "" },
  112: { name: "", role: "" },
  113: { name: "", role: "" },
  114: { name: "", role: "" },
  115: { name: "", role: "" },
  116: { name: "", role: "" },
  117: { name: "", role: "" },
  118: { name: "", role: "" },
  119: { name: "", role: "" },
  120: { name: "", role: "" },
  121: { name: "", role: "" },
  122: { name: "", role: "" },
  123: { name: "", role: "" },
  124: { name: "", role: "" },
  125: { name: "", role: "" },
  126: { name: "", role: "" },
  127: { name: "", role: "" },
  128: { name: "", role: "" },
  129: { name: "", role: "" },
  130: { name: "", role: "" },
  131: { name: "", role: "" },
  132: { name: "", role: "" },
  133: { name: "", role: "" },
  134: { name: "", role: "" },
  135: { name: "", role: "" },
  136: { name: "", role: "" },
  137: { name: "", role: "" },
  138: { name: "", role: "" },
  139: { name: "", role: "" },
  140: { name: "", role: "" },
  141: { name: "", role: "" },
  142: { name: "", role: "" },
  143: { name: "", role: "" },
  144: { name: "", role: "" },
  145: { name: "", role: "" },
  146: { name: "", role: "" },
  147: { name: "", role: "" },
  148: { name: "", role: "" },
  149: { name: "", role: "" },
  150: { name: "", role: "" },
  151: { name: "", role: "" },
  152: { name: "", role: "" },
  153: { name: "", role: "" },
  154: { name: "", role: "" },
  155: { name: "", role: "" },
  156: { name: "", role: "" },
  157: { name: "", role: "" },
  158: { name: "", role: "" },
  159: { name: "", role: "" },
  160: { name: "", role: "" },
  161: { name: "", role: "" },
  162: { name: "", role: "" },
  163: { name: "", role: "" },
  164: { name: "", role: "" },
  165: { name: "", role: "" },
  166: { name: "", role: "" },
  167: { name: "", role: "" },
  168: { name: "", role: "" },
  169: { name: "", role: "" },
  170: { name: "", role: "" },
  171: { name: "", role: "" },
  172: { name: "", role: "" },
  173: { name: "", role: "" },
  174: { name: "", role: "" },
  175: { name: "", role: "" },
  176: { name: "", role: "" },
  177: { name: "", role: "" },
  178: { name: "", role: "" },
  179: { name: "", role: "" },
  180: { name: "", role: "" },
  181: { name: "", role: "" },
  182: { name: "", role: "" },
  183: { name: "", role: "" },
  184: { name: "", role: "" },
  185: { name: "", role: "" },
  186: { name: "", role: "" },
  187: { name: "", role: "" },
  188: { name: "", role: "" },
  189: { name: "", role: "" },


};

const players = [
  {
    name: "みかん",
    rank: "マスター",
    note: "鳥ポケモンしか使えない縛り",
    pokemon: [
      { id: 27, tier: "S" },
      { id: 8, tier: "S" },
      { id: 69, tier: "A" },
      { id: 22, tier: "B" },
      { id: 16, tier: "B" },
    ],
  },
  {
    name: "びわこ",
    rank: "マスター",
    note: "",
    pokemon: [
      { id: 60, tier: "S" },
      { id: 18, tier: "S" },
      { id: 13, tier: "B" },
      { id: 14, tier: "B" },
    ],
  },
  {
    name: "Rito",
    rank: "マスター",
    note: "",
    pokemon: [
      { id: 9, tier: "S" },
      { id: 10, tier: "A" },
      { id: 11, tier: "D" },
      { id: 12, tier: "B" },
    ],
  },
  {
    name: "ウツボ先生",
    rank: "エリート",
    note: "",
    pokemon: [
      { id: 13, tier: "S" },
      { id: 14, tier: "C" },
      { id: 15, tier: "A" },
      { id: 16, tier: "B" },
    ],
  },
  {
    name: "すらいむ",
    rank: "マスター",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "れもん",
    rank: "エキスパート",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ケイ素",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "どわのぶ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ちゃそ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "まなえ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "かれーぱん",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "たぴ",
    rank: "マスター",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ピザ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ラッキー",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "タコトラ",
    rank: "エリート",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "つとむ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "たなか",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ばに",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "くま",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "はるちゃ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "あこ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "るしあ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "とんり",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },
  {
    name: "ましゅまろ",
    rank: "",
    note: "",
    pokemon: [
      {id: 1, tier: "S"},
    ],
  },

];

const tierOrder = ["S", "A", "B", "C", "D"];
const rankOrder = ["マスター", "エキスパート", "エリート", "ハイパー", "スーパー", "ルーキー"];
const state = {
  query: "",
  role: "all",
};

const playerList = document.querySelector("#playerList");
const playerTemplate = document.querySelector("#playerTemplate");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const resultLabel = document.querySelector("#resultLabel");
const rankBoard = document.querySelector("#rankBoard");
const playerCount = document.querySelector("#playerCount");
const pokemonCount = document.querySelector("#pokemonCount");
const topRank = document.querySelector("#topRank");

function resolvePokemon(entry) {
  const catalogData = pokemonCatalog[entry.id];

  if (!catalogData) {
    return {
      id: entry.id,
      name: `未登録ID: ${entry.id}`,
      role: "未設定",
      tier: entry.tier,
    };
  }

  return {
    id: entry.id,
    tier: entry.tier,
    ...catalogData,
  };
}

function getPlayerPokemon(player) {
  return player.pokemon.map(resolvePokemon);
}

function matchesFilters(player) {
  const query = state.query.trim().toLowerCase();
  const pokemonList = getPlayerPokemon(player);
  const roleMatch =
    state.role === "all" || pokemonList.some((pokemon) => pokemon.role === state.role);

  if (!query) {
    return roleMatch;
  }

  const nameMatch = player.name.toLowerCase().includes(query);
  const pokemonMatch = pokemonList.some((pokemon) => pokemon.name.toLowerCase().includes(query));
  return roleMatch && (nameMatch || pokemonMatch);
}

function getVisiblePokemon(player) {
  return getPlayerPokemon(player).filter(
    (pokemon) => state.role === "all" || pokemon.role === state.role,
  );
}

function createPokemonChip(pokemon) {
  const chip = document.createElement("span");
  chip.className = "pokemon-chip";
  chip.innerHTML = `<span class="role-dot role-${pokemon.role}" aria-hidden="true"></span><span>${pokemon.name}</span>`;
  chip.title = pokemon.role;
  return chip;
}

function renderTierRows(container, pokemonList) {
  container.replaceChildren();

  tierOrder.forEach((tier) => {
    const tierPokemon = pokemonList.filter((pokemon) => pokemon.tier === tier);
    if (tierPokemon.length === 0) return;

    const row = document.createElement("div");
    row.className = "tier-row";
    row.innerHTML = `<span class="tier-label tier-${tier.toLowerCase()}">${tier}</span><div class="tier-tags"></div>`;

    const tags = row.querySelector(".tier-tags");
    tierPokemon.forEach((pokemon) => tags.append(createPokemonChip(pokemon)));
    container.append(row);
  });
}

function openPlayerDetail(card, toggle, detail) {
  toggle.setAttribute("aria-expanded", "true");
  card.classList.add("is-open");
  detail.style.height = "0px";

  requestAnimationFrame(() => {
    detail.style.height = `${detail.scrollHeight}px`;
  });
}

function closePlayerDetail(card, toggle, detail) {
  toggle.setAttribute("aria-expanded", "false");
  detail.style.height = `${detail.scrollHeight}px`;

  requestAnimationFrame(() => {
    card.classList.remove("is-open");
    detail.style.height = "0px";
  });
}

function renderPlayers() {
  const visiblePlayers = players.filter(matchesFilters);
  playerList.replaceChildren();

  if (visiblePlayers.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "条件に合うプレイヤーが見つかりません。";
    playerList.append(empty);
  }

  visiblePlayers.forEach((player) => {
    const fragment = playerTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".player-card");
    const toggle = fragment.querySelector(".player-toggle");
    const avatar = fragment.querySelector(".avatar");
    const detail = fragment.querySelector(".player-detail");
    const tierStrip = fragment.querySelector(".tier-strip");
    const pokemonGrid = fragment.querySelector(".pokemon-grid");
    const visiblePokemon = getVisiblePokemon(player);

    avatar.textContent = player.name.slice(0, 1);
    fragment.querySelector(".player-name").textContent = player.name;
    fragment.querySelector(".player-note").textContent = player.note;
    fragment.querySelector(".player-meta").textContent =
      `${player.rank} / ${visiblePokemon.length}体 / ${player.pokemon.length}体`;

    renderTierRows(tierStrip, visiblePokemon);
    visiblePokemon.forEach((pokemon) => pokemonGrid.append(createPokemonChip(pokemon)));
    detail.style.height = "0px";

    detail.addEventListener("transitionend", (event) => {
      if (event.propertyName !== "height" || !card.classList.contains("is-open")) return;
      detail.style.height = "auto";
    });

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closePlayerDetail(card, toggle, detail);
      } else {
        openPlayerDetail(card, toggle, detail);
      }
    });

    playerList.append(fragment);
  });

  resultLabel.textContent = `表示中 ${visiblePlayers.length}人`;
}

function renderRankBoard() {
  const visiblePlayers = players.filter(matchesFilters);

  rankBoard.replaceChildren();

  if (visiblePlayers.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "ランク表示できるプレイヤーがいません。";
    rankBoard.append(empty);
    return;
  }

  rankOrder.forEach((rank) => {
    const rankPlayers = visiblePlayers.filter((player) => player.rank === rank);

    const row = document.createElement("div");
    row.className = "rank-row";
    row.innerHTML = `<span class="rank-label">${rank}</span><div class="rank-members"></div>`;

    const members = row.querySelector(".rank-members");
    if (rankPlayers.length === 0) {
      const empty = document.createElement("span");
      empty.className = "rank-empty";
      empty.textContent = "-";
      members.append(empty);
    } else {
      rankPlayers.forEach((player) => {
        const badge = document.createElement("span");
        badge.className = "rank-player";
        badge.textContent = player.name;
        members.append(badge);
      });
    }

    rankBoard.append(row);
  });
}

function renderSummary() {
  const visiblePlayers = players.filter(matchesFilters);
  const visiblePokemon = visiblePlayers.flatMap(getVisiblePokemon);
  const highestRank = rankOrder.find((rank) => visiblePlayers.some((player) => player.rank === rank));

  playerCount.textContent = visiblePlayers.length;
  pokemonCount.textContent = visiblePokemon.length;
  topRank.textContent = highestRank || "-";
}

function render() {
  renderPlayers();
  renderRankBoard();
  renderSummary();
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((current) => current.classList.remove("is-active"));
    button.classList.add("is-active");
    state.role = button.dataset.role;
    render();
  });
});

render();
