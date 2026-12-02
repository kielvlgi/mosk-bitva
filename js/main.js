const HEROES = [
  {
    name: "Зоя Космодемьянская",
    short: "Героиня, ставшая символом мужества",
    role: "Разведчица-диверсантка войсковой части № 9903, 18 лет",
    img: "images/zoya.png",
    cap: "Зоя Космодемьянская, архивная фотография (1941). Общественное достояние.",
    bio: "Московская школьница, ученица 10-го класса 201-й школы, осенью 1941 года добровольцем ушла в разведывательно-диверсионную часть Западного фронта. В ноябре 1941 года была схвачена в деревне Петрищево при выполнении задания, не выдала товарищей под пытками и была казнена 29 ноября 1941 года.",
    meta: "Первая женщина — Герой Советского Союза в годы Великой Отечественной войны (посмертно, 16 февраля 1942 года).",
    featured: true,
    tilt: "-0.7deg"
  },
  {
    name: "Георгий Жуков",
    short: "Командующий, приведший к победе",
    role: "Генерал армии, командующий Западным фронтом",
    img: "images/geroi/zhukov.jpg",
    cap: "Г. К. Жуков, архивный портрет (1944–1945). Общественное достояние.",
    bio: "10 октября 1941 года принял командование Западным фронтом в критический момент, когда враг прорвался под Вязьмой. Выстроил жёсткую оборону на Можайском, Волоколамском и Малоярославецком направлениях, а в декабре возглавил контрнаступление, отбросившее вермахт от столицы.",
    meta: "Награждён медалью «За оборону Москвы». Четырежды Герой Советского Союза, Маршал Советского Союза.",
    featured: true,
    tilt: "0.55deg"
  },
  {
    name: "Иван Панфилов",
    short: "Остановивший танки под Москвой",
    role: "Генерал-майор, командир 316-й стрелковой дивизии",
    img: "images/geroi/panfilov.jpg",
    cap: "Генерал-майор И. В. Панфилов на позициях под Москвой, осень 1941 года. Общественное достояние.",
    bio: "Сформировал 316-ю стрелковую дивизию и в октябре — ноябре 1941 года держал оборону на Волоколамском направлении. Его дивизия стала образцом противотанковой стойкости и сорвала стремительный прорыв к Москве. Погиб 18 ноября 1941 года у деревни Гусенёво.",
    meta: "Дивизия стала 8-й гвардейской имени И. В. Панфилова. Герой Советского Союза (посмертно, 12 апреля 1942 года).",
    featured: true,
    tilt: "-0.45deg"
  },
  {
    name: "Виктор Талалихин",
    short: "Первый ночной таран",
    role: "Младший лейтенант, лётчик-истребитель 177-го ИАП ПВО",
    img: "images/geroi/talalikhin.jpg",
    cap: "Виктор Талалихин, архивный портрет 1941 года. mos.ru / Викисклад, CC BY 4.0.",
    bio: "В ночь на 7 августа 1941 года на истребителе И-16 над Подмосковьем, израсходовав боекомплект, совершил первый в истории ночной воздушный таран немецкого бомбардировщика He-111, рвавшегося к Москве. Погиб в воздушном бою 27 октября 1941 года под Подольском.",
    meta: "Герой Советского Союза (8 августа 1941 года). Навечно зачислен в списки своего полка.",
    featured: true,
    tilt: "0.65deg"
  },
  {
    name: "Константин Рокоссовский",
    short: "Оборона Волоколамского рубежа",
    role: "Генерал-лейтенант, командующий 16-й армией",
    img: "images/geroi/rokossovsky.jpg",
    cap: "К. К. Рокоссовский, архивный портрет 1945 года. Общественное достояние.",
    bio: "Командуя 16-й армией на северо-западных подступах к Москве, удержал линию Волоколамск — Истра — Крюково против танковых ударов вермахта. В декабре 1941 года войска армии освободили Истру и Волоколамск.",
    meta: "Дважды Герой Советского Союза, Маршал Советского Союза.",
    featured: false
  },
  {
    name: "Лев Доватор",
    short: "Рейды конников в тылу врага",
    role: "Генерал-майор, командир 2-го гвардейского кавалерийского корпуса",
    img: "images/geroi/dovator.jpg",
    cap: "Генерал-майор Л. М. Доватор, 1941 год. Общественное достояние.",
    bio: "Конные группы под его командованием совершали смелые рейды по немецким тылам, уничтожая штабы, склады и линии связи. В декабре 1941 года корпус преследовал отступающего врага до реки Рузы. Погиб 19 декабря 1941 года.",
    meta: "Герой Советского Союза (посмертно, 21 декабря 1941 года).",
    featured: false
  },
  {
    name: "Михаил Катуков",
    short: "Танковый щит под Мценском",
    role: "Полковник, командир 4-й (1-й гвардейской) танковой бригады",
    img: "images/geroi/katukov.jpg",
    cap: "М. Е. Катуков, архивный портрет. Викисклад, CC BY 4.0.",
    bio: "В октябре 1941 года под Орлом и Мценском применил тактику танковых засад на Т-34, нанеся тяжёлый урон 2-й танковой группе Гудериана и выиграв время для обороны подступов к Туле и Москве.",
    meta: "4-я танковая бригада первой в Красной армии получила звание гвардейской (11 ноября 1941 года).",
    featured: false
  },
  {
    name: "Народные ополченцы",
    short: "Москвичи, вставшие на защиту столицы",
    role: "Дивизии народного ополчения Москвы, 1941 год",
    img: "images/tyl/opolchenie.jpg",
    cap: "Московские рабочие-ополченцы, 1941 год. РИА Новости, CC BY-SA 3.0.",
    bio: "Рабочие, инженеры, студенты, преподаватели и учёные добровольно вступили в 12 дивизий московского народного ополчения. Осенью 1941 года они приняли на себя тяжелейший удар под Вязьмой и на ближних рубежах столицы.",
    meta: "Более 160 тысяч москвичей ушли в ополчение и истребительные батальоны в 1941 году.",
    featured: false
  }
];

const TIMELINE = [
  ["30 сентября – 2 октября 1941", "Операция «Тайфун»", "Немецкая группа армий «Центр» начинает генеральное наступление на Москву. Враг рассчитывает взять столицу до наступления зимы.", "images/geroi/battle-attack.jpg", "Орудийный расчёт на обороне Москвы, 1941 год. РИА Новости, CC BY-SA 3.0."],
  ["10 – 19 октября 1941", "Жуков принимает фронт и осадное положение", "10 октября Георгий Жуков назначен командующим Западным фронтом. С 20 октября в Москве введено осадное положение; на улицах устанавливают противотанковые ежи и баррикады.", "images/rubezh.jpg", "Московская улица, зима 1941 года: противотанковые ежи и жители на разборе."],
  ["7 ноября 1941", "Парад на Красной площади", "В восемь утра в снегопад проходит военный парад. Командует Павел Артемьев, принимает Семён Будённый. Прямо с Красной площади части уходят на фронт.", "images/tyl/parad-front.jpg", "Красная площадь, 7 ноября 1941 года: войска уходят на передовую. РИА Новости, CC BY-SA 3.0."],
  ["15 – 29 ноября 1941", "Решающие бои на подступах", "Дивизия Панфилова и 16-я армия Рокоссовского держат Волоколамское направление; под Тулой остановлены танки Гудериана. 29 ноября в Петрищеве казнена Зоя Космодемьянская.", "images/tyl/boi.jpg", "Бой в окрестностях Москвы, 1941 год. РИА Новости, CC BY-SA 3.0."],
  ["5 – 6 декабря 1941", "Контрнаступление под Москвой", "Войска Калининского, Западного и Юго-Западного фронтов переходят в контрнаступление. В декабре освобождены Истра, Клин, Солнечногорск, Волоколамск и Наро-Фоминск.", "images/geroi/smashed-tank.jpg", "Подбитый немецкий танк Pz.II в снегу под Москвой, зима 1941 года. РИА Новости, CC BY-SA 3.0."],
  ["20 апреля 1942", "Завершение Московской битвы", "Враг отброшен на 100–250 километров от столицы. План молниеносной войны «Барбаросса» окончательно сорван. В 1965 году Москве присвоено звание «Город-герой».", "images/tyl/naro.jpg", "Сапёры после освобождения Наро-Фоминска, 1941–1942 гг. РИА Новости, CC BY-SA 3.0."]
];

const CITIES = [
  ["Москва", 350, 235, "Прифронтовая столица: ПВО на крышах, аэростаты, баррикады, ночные смены на заводах и парад 7 ноября 1941 года.", "right", "images/tyl/parad-front.jpg", "Парад 7 ноября 1941 года. РИА Новости, CC BY-SA 3.0."],
  ["Волоколамск", 215, 150, "Здесь держали удар 316-я дивизия Панфилова и 16-я армия Рокоссовского. Освобождён 20 декабря 1941 года.", "left", "images/geroi/war-winter.jpg", "Зимние бои под Москвой. РИА Новости, CC BY-SA 3.0."],
  ["Клин", 290, 85, "Северо-западное направление. Освобождён 15 декабря 1941 года в ходе Клинско-Солнечногорской операции.", "left", "images/geroi/smashed-tank.jpg", "Подбитая техника врага в декабре 1941. РИА Новости, CC BY-SA 3.0."],
  ["Дмитров", 385, 98, "Северный рубеж у канала Москва — Волга. 1-я ударная армия сорвала попытку обхода столицы с севера.", "right", "images/geroi/battle-attack.jpg", "Артиллерия на подступах к Москве. РИА Новости, CC BY-SA 3.0."],
  ["Истра", 248, 192, "Тяжёлые бои в конце ноября. Освобождена 11 декабря 1941 года — одной из первых в контрнаступлении.", "left", "images/tyl/boi.jpg", "Бой в Подмосковье, 1941. РИА Новости, CC BY-SA 3.0."],
  ["Можайск", 148, 240, "Центр Можайской линии обороны и боёв на Бородинском поле. Освобождён 20 января 1942 года.", "left", "images/tyl/rubezh-stroika.jpg", "Строительство укреплений под Москвой. РИА Новости, CC BY-SA 3.0."],
  ["Наро-Фоминск", 242, 312, "Фронт прошёл по реке Наре через город. Освобождён 26 декабря 1941 года.", "left", "images/tyl/naro.jpg", "После освобождения Наро-Фоминска. РИА Новости, CC BY-SA 3.0."],
  ["Серпухов", 345, 378, "Южные подступы к столице, оборонительный рубеж 49-й армии на реке Оке.", "right", "", ""],
  ["Тула", 374, 446, "Непокорённый щит на южном фланге Москвы. Сорвала охват столицы с юга. Город-герой.", "right", "", ""]
];

const STORIES = [
  ["Небо под защитой", "Лётчики-истребители, зенитчики на крышах Москвы и аэростаты заграждения не позволили люфтваффе разрушить столицу.", "images/tyl/aerostat.jpg", "Аэростаты заграждения на московской улице, 1941. РИА Новости, CC BY-SA 3.0."],
  ["Оборонительные рубежи", "Сотни тысяч москвичей, преимущественно женщины и подростки, рыли противотанковые рвы и окопы под осенним дождём и морозом.", "images/tyl/rubezh-stroika.jpg", "Москвичи строят укрепления, осень 1941. РИА Новости, CC BY-SA 3.0."],
  ["Заводы фронта", "Оставшиеся в городе цеха круглосуточно выпускали снаряды, авиабомбы, автоматы ППШ и пусковые установки «Катюша».", "images/tyl/zavod.jpg", "Сборка авиабомб на московском заводе, 1941. РИА Новости, CC BY-SA 3.0."],
  ["Дежурство на крышах", "Бойцы МПВО и школьники тушили зажигательные бомбы песком и щипцами, спасая дома, библиотеки и музеи от пожаров.", "images/tyl/zazhigalki.jpg", "Обучение тушению зажигательных бомб, площадь Свердлова, 1941. РИА Новости, CC BY-SA 3.0."],
  ["«Говорит Москва!»", "Сводки Совинформбюро в исполнении Юрия Левитана поддерживали всю страну, доказывая, что столица стоит.", "images/tyl/levitan.jpg", "Юрий Левитан у микрофона, 1940-е. Викисклад, CC BY 4.0."],
  ["Оркестр парада 7 ноября", "Сводный оркестр Василия Агапкина играл на заснеженной Красной площади под угрозой налёта. <a href='https://archive.org/details/ParadeOnRedSquareOnNovember7th1941' target='_blank' rel='noopener'>Открыть кинохронику →</a>", "images/tyl/parad-orkestr.jpg", "Барабанщики парада 7 ноября 1941. Фото В. Малышева, Главархив Москвы, CC BY 4.0."]
];

const $ = s => document.querySelector(s);

/* Render Band 3: 4 Old-Album Hero Portrait Cards + 5th "Их подвиг бессмертен" Card */
const heroesRow = $('#heroesRow');
HEROES.filter(h => h.featured).forEach((h, idx) => {
  const slot = document.createElement('div');
  slot.className = 'album-slot rv-album';
  slot.style.setProperty('--d', (idx * 115) + 'ms');
  slot.style.setProperty('--tilt', h.tilt || '0deg');

  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'hero-card';
  card.innerHTML =
    `<div class="portrait"><img src="${h.img}" alt="${h.name}"></div>` +
    `<div class="meta"><h3>${h.name}</h3><p>${h.short}</p></div>`;
  card.onclick = () => openHeroesModal(idx);
  slot.append(card);
  heroesRow.append(slot);
});

const immSlot = document.createElement('div');
immSlot.className = 'album-slot immortal-slot rv-album';
immSlot.style.setProperty('--d', '460ms');
immSlot.style.setProperty('--tilt', '-0.4deg');

const imm = document.createElement('div');
imm.className = 'immortal-card';
imm.innerHTML =
  `<img src="images/geroi/hero-moscow.jpg" alt="Атака советских бойцов под Москвой, зима 1941">` +
  `<div class="immortal-title">Их подвиг<br>бессмертен</div>` +
  `<button class="btn-crimson" type="button">Узнать всех героев →</button>`;
imm.querySelector('button').onclick = () => openHeroesModal(0);
immSlot.append(imm);
heroesRow.append(immSlot);

/* Smooth Scroll Reveal Observer for pages, torn photos & album portraits */
const revealEls = document.querySelectorAll('.rv, .rv-album');
if ('IntersectionObserver' in window) {
  const ro = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('on');
        ro.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => ro.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('on'));
}

/* Modal Engine */
const modal = $('#modal');
const modalTitle = $('#modalTitle');
const modalBody = $('#modalBody');

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
$('#modalClose').onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

/* 1. Modal: About Battle (Chronicle + Interactive Staff Map — unified palette, NO yellow, NO diamonds) */
function openAboutModal(tab = 'timeline') {
  openModal('Московская битва · Хроника и рубежи', `
    <div class="mtabs">
      <button type="button" id="tbTl" class="${tab === 'timeline' ? 'active' : ''}">Хроника битвы (1941–1942)</button>
      <button type="button" id="tbMp" class="${tab === 'map' ? 'active' : ''}">Интерактивная карта рубежей</button>
    </div>
    <div id="aboutModalPane"></div>
  `);

  const renderTl = () => {
    $('#tbTl').classList.add('active');
    $('#tbMp').classList.remove('active');
    $('#aboutModalPane').innerHTML = `<div class="tl-list">` + TIMELINE.map((t, idx) => `
      <div class="tl-item" style="animation-delay:${idx * 70}ms">
        <time>${t[0]}</time>
        <h4>${t[1]}</h4>
        <p>${t[2]}</p>
        <figure>
          <div class="torn-paper-sheet"><img src="${t[3]}" alt="${t[1]}" loading="lazy"></div>
          <figcaption>${t[4]}</figcaption>
        </figure>
      </div>`).join('') + `</div>`;
  };

  const renderMap = () => {
    $('#tbMp').classList.add('active');
    $('#tbTl').classList.remove('active');
    $('#aboutModalPane').innerHTML = `
      <div class="mtabs">
        <button type="button" id="mp1" class="active">Октябрь – ноябрь: оборона</button>
        <button type="button" id="mp2">Декабрь – апрель: контрнаступление</button>
      </div>
      <div class="map-wrap">
        <svg class="map" viewBox="0 0 700 500" role="img" aria-label="Схема подступов к Москве">
          <defs><pattern id="gd" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#241c17" stroke-width="1"/></pattern></defs>
          <rect width="700" height="500" fill="url(#gd)"/>
          <circle cx="350" cy="235" r="190" fill="none" stroke="rgba(218,204,185,0.28)" stroke-width="1.5" stroke-dasharray="4 7"/>
          <circle cx="350" cy="235" r="95" fill="none" stroke="rgba(218,204,185,0.44)" stroke-width="1.5" stroke-dasharray="4 7"/>
          <text x="466" y="62" fill="#9d9081" font-size="13" font-family="PT Serif" font-style="italic">Можайская линия</text>
          <text x="394" y="148" fill="#c7bba9" font-size="13" font-family="PT Serif" font-style="italic">Ближние рубежи</text>
          <g id="mg1">
            <path class="fl" stroke="#ad2b22" d="M12 240 L150 240 L335 236"/>
            <path class="fl" stroke="#ad2b22" d="M88 22 L215 150 L335 230"/>
            <path class="fl" stroke="#ad2b22" d="M328 6 L290 85 L340 225"/>
            <path class="fl" stroke="#ad2b22" d="M402 494 L372 445 L352 255"/>
          </g>
          <g id="mg2" style="display:none">
            <path class="fl" stroke="#e6dac8" d="M340 232 L215 150 L90 42"/>
            <path class="fl" stroke="#e6dac8" d="M342 226 L290 85 L270 12"/>
            <path class="fl" stroke="#e6dac8" d="M335 238 L150 240 L12 240"/>
            <path class="fl" stroke="#e6dac8" d="M340 245 L245 310 L118 400"/>
          </g>
          <g id="mcts"></g>
        </svg>
        <div class="city-info" id="mci"></div>
      </div>`;
    const NS = 'http://www.w3.org/2000/svg';
    const cts = $('#mcts');
    CITIES.forEach((c, idx) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'city');
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', c[1]); dot.setAttribute('cy', c[2]); dot.setAttribute('r', '7');
      const txt = document.createElementNS(NS, 'text');
      txt.setAttribute('x', c[4] === 'left' ? c[1] - 13 : c[1] + 13);
      txt.setAttribute('y', c[2] + 5);
      txt.setAttribute('text-anchor', c[4] === 'left' ? 'end' : 'start');
      txt.textContent = c[0];
      g.append(dot, txt);
      const show = () => {
        cts.querySelectorAll('.city').forEach(x => x.classList.remove('on'));
        g.classList.add('on');
        const pic = c[5]
          ? `<figure><div class="torn-paper-sheet"><img src="${c[5]}" alt="${c[0]}"></div><figcaption>${c[6]}</figcaption></figure>`
          : '';
        $('#mci').innerHTML = `<h4>${c[0]}</h4><p>${c[3]}</p>${pic}`;
      };
      g.onclick = show;
      cts.append(g);
      if (idx === 0) show();
    });
    $('#mp1').onclick = () => {
      $('#mp1').classList.add('active'); $('#mp2').classList.remove('active');
      $('#mg1').style.display = ''; $('#mg2').style.display = 'none';
    };
    $('#mp2').onclick = () => {
      $('#mp2').classList.add('active'); $('#mp1').classList.remove('active');
      $('#mg2').style.display = ''; $('#mg1').style.display = 'none';
    };
  };
  $('#tbTl').onclick = renderTl;
  $('#tbMp').onclick = renderMap;
  tab === 'map' ? renderMap() : renderTl();
}

/* 2. Modal: Heroes Dossier */
function openHeroesModal(activeIdx = 0) {
  openModal('Герои Московской битвы · Архивное досье', `
    <div class="hero-pills" id="hPills"></div>
    <div id="hDossierWrap"></div>
  `);
  const pills = $('#hPills');
  const wrap = $('#hDossierWrap');
  const show = idx => {
    const h = HEROES[idx];
    pills.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === idx));
    wrap.innerHTML = `
      <div class="dossier-grid">
        <figure class="dossier-pic">
          <div class="torn-paper-sheet"><img src="${h.img}" alt="${h.name}"></div>
          <figcaption>${h.cap}</figcaption>
        </figure>
        <div class="dossier-body">
          <h4>${h.name}</h4>
          <div class="dossier-role">${h.role}</div>
          <p>${h.bio}</p>
          <p class="dossier-meta">${h.meta}</p>
        </div>
      </div>`;
  };
  HEROES.forEach((h, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = h.name;
    b.onclick = () => show(i);
    pills.append(b);
  });
  show(activeIdx);
}

/* 3. Modal: Stories */
function openStoriesModal() {
  openModal('Истории фронта и тыла', `
    <div class="stories-grid">
      ${STORIES.map((s, idx) => `
        <article class="story-card" style="animation-delay:${idx * 65}ms">
          <div class="torn-paper-sheet"><img src="${s[2]}" alt="${s[0]}" loading="lazy"></div>
          <div class="sbd">
            <h4>${s[0]}</h4>
            <p>${s[1]}</p>
            <div class="scap">${s[3]}</div>
          </div>
        </article>`).join('')}
    </div>
  `);
}

/* 4. Modal: Candle + Family Archive (localStorage) */
const KEY = 'geroi-moskvy-archive-v1';
const CANDLE = 'geroi-moskvy-candle-v1';
function loadCases() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
function saveCases(list) { localStorage.setItem(KEY, JSON.stringify(list)); }

function openMemoryModal() {
  let cnt = Number(localStorage.getItem(CANDLE) || 0);
  openModal('Сохранить память · Семейный архив', `
    <div class="candle-bar">
      <button class="btn-crimson" id="mCandleBtn" type="button">Зажечь свечу памяти</button>
      <div class="candle-ico" aria-hidden="true"><i></i><b></b></div>
      <div class="candle-cnt" id="mCandleCnt">Свечей зажжено: ${cnt}</div>
    </div>
    <div class="arch-grid">
      <form class="arch-form" id="mArchForm">
        <h4>Новое дело в семейном архиве</h4>
        <div><label for="mfn">Фамилия, имя, отчество</label><input id="mfn" placeholder="Например, Иванов Пётр Сергеевич"></div>
        <div><label for="mfy">Годы жизни, звание / кем доводится</label><input id="mfy" placeholder="1918–1994, сержант, прадед"></div>
        <div><label for="mfp">Часть, рубеж или место работы в 1941–1942</label><input id="mfp" placeholder="Дивизия, ополчение, завод, госпиталь"></div>
        <div><label for="mfs">Семейная история</label><textarea id="mfs" rows="3" placeholder="Воспоминания, награды, письма"></textarea></div>
        <div><label for="mff">Фотография из семейного альбома</label><input id="mff" type="file" accept="image/*"></div>
        <button class="btn-crimson" type="submit" style="justify-content:center">Добавить в архив</button>
      </form>
      <div class="arch-list" id="mArchList"></div>
    </div>
  `);

  $('#mCandleBtn').onclick = () => {
    cnt += 1;
    localStorage.setItem(CANDLE, String(cnt));
    $('#mCandleCnt').textContent = 'Свечей зажжено: ' + cnt;
  };

  const renderList = () => {
    const list = loadCases();
    const box = $('#mArchList');
    if (!list.length) {
      box.innerHTML = `<div class="arch-empty">Семейный архив пока пуст. Заполните карточку слева — запись и фотография сохранятся локально в вашем браузере.</div>`;
      return;
    }
    box.innerHTML = '';
    list.slice().reverse().forEach(it => {
      const d = document.createElement('div');
      d.className = 'arch-card';
      if (it.img) {
        const im = document.createElement('img');
        im.src = it.img; im.alt = 'Семейное фото';
        d.append(im);
      }
      const c = document.createElement('div');
      const h = document.createElement('h4'); h.textContent = it.name;
      const y = document.createElement('p'); y.textContent = it.years || '';
      const p = document.createElement('p'); p.textContent = it.place || '';
      const s = document.createElement('p'); s.textContent = it.story || '';
      c.append(h, y, p, s);
      d.append(c);
      box.append(d);
    });
  };
  renderList();

  let uploaded = '';
  $('#mff').onchange = e => {
    const f = e.target.files && e.target.files[0];
    if (!f) { uploaded = ''; return; }
    const r = new FileReader();
    r.onload = () => { uploaded = r.result; };
    r.readAsDataURL(f);
  };
  $('#mArchForm').onsubmit = e => {
    e.preventDefault();
    const name = $('#mfn').value.trim();
    if (!name) { $('#mfn').focus(); return; }
    const list = loadCases();
    list.push({ name, years: $('#mfy').value.trim(), place: $('#mfp').value.trim(), story: $('#mfs').value.trim(), img: uploaded });
    saveCases(list);
    uploaded = '';
    $('#mArchForm').reset();
    renderList();
  };
}

/* 5. Modal: Sources & Licenses */
function openSourcesModal() {
  openModal('Источники сведений и архивных фотографий', `
    <p style="margin-top:0;color:#c9beb0">Для всех портретов героев и кадров военной хроники использованы подлинные архивные фотографии в высоком качестве.</p>
    <ol class="src-list">
      <li>Сведения о ходе и датах Битвы за Москву (30 сентября 1941 — 20 апреля 1942): <a href="https://ru.wikipedia.org/wiki/Битва_за_Москву" target="_blank" rel="noopener">Википедия</a>, проект <a href="https://www.mos.ru/city/projects/may-defense/" target="_blank" rel="noopener">«Оборона Москвы» (mos.ru)</a>, ОБД «Мемориал» и «Подвиг народа».</li>
      <li>Первый экран — авторский фон: Кремль, бой и портрет полководца.</li>
      <li>Фотохроника битвы и тыла — «Зимняя война» (RIAN #284), «Атака под Москвой» (RIAN #4406), «Оборона Москвы» (RIAN #46802), «Подбитый Pz.II» (RIAN #2567), парад 7 ноября 1941, ополченцы, бой под Москвой, аэростаты, укрепления, заводы и тушение зажигательных бомб — фотоархив РИА Новости на Викискладе, CC BY-SA 3.0.</li>
      <li>Портреты героев — Зоя Космодемьянская (1941), Георгий Жуков (1944–1945), Иван Панфилов (1941), Константин Рокоссовский (1945), Лев Доватор (1941) — Викисклад, общественное достояние; Виктор Талалихин (1941, mos.ru), Михаил Катуков и Юрий Левитан — Викисклад, CC BY 4.0.</li>
      <li>Оркестр на параде 7 ноября 1941 — фото В. Малышева, Главархив Москвы, CC BY 4.0. Кинохроника: <a href="https://archive.org/details/ParadeOnRedSquareOnNovember7th1941" target="_blank" rel="noopener">Internet Archive</a>.</li>
      <li>Художественный мемориальный фон раздела «Мы помним...» сохранён по авторскому макету проекта.</li>
    </ol>
    <p style="margin-top:1.3rem;padding-top:1rem;border-top:1px solid rgba(218,204,185,.16);font-size:.86rem;color:#9d9081">
      Конкурсная работа «Страницы народного подвига. Битва за Москву» · Колледж информатики и программирования Финансового университета при Правительстве РФ.
    </p>
  `);
}

document.querySelectorAll('[data-open]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const t = el.getAttribute('data-open');
    if (t === 'about') openAboutModal('timeline');
    else if (t === 'stories') openStoriesModal();
    else if (t === 'memory') openMemoryModal();
    else if (t === 'sources') openSourcesModal();
  });
});

/* Subtle Snow Particles in Hero */
const cv = $('#sn');
const cx = cv.getContext('2d');
let flakes = [];
function resizeSnow() {
  cv.width = cv.offsetWidth;
  cv.height = cv.offsetHeight;
  flakes = Array.from({ length: Math.round(cv.width / 16) }, () => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    r: Math.random() * 1.7 + 0.5,
    s: Math.random() * 0.65 + 0.25,
    d: Math.random() * 6
  }));
}
resizeSnow();
addEventListener('resize', resizeSnow);
let tk = 0;
(function snowLoop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  cx.fillStyle = 'rgba(235,226,210,0.45)';
  tk += 0.008;
  flakes.forEach(f => {
    f.y += f.s;
    f.x += Math.sin(tk + f.d) * 0.45 + 0.25;
    if (f.y > cv.height) { f.y = -4; f.x = Math.random() * cv.width; }
    if (f.x > cv.width) f.x = 0;
    cx.beginPath();
    cx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    cx.fill();
  });
  requestAnimationFrame(snowLoop);
})();

/* Opening countdown: dates run from 30 September to 5 December 1941 */
const msg = 'ГОВОРИТ МОСКВА...';
let mi = 0;
const ty = setInterval(() => {
  $('#lt').textContent = msg.slice(0, ++mi);
  if (mi >= msg.length) clearInterval(ty);
}, 110);
let pr = 0;
const t0 = Date.parse('1941-09-30');
const t1 = Date.parse('1941-12-05');
const li = setInterval(() => {
  pr += Math.random() * 5 + 2;
  if (pr >= 100) {
    pr = 100;
    clearInterval(li);
    setTimeout(() => $('#ld').classList.add('off'), 500);
  }
  $('#lb').style.width = pr + '%';
  const d = new Date(t0 + (t1 - t0) * pr / 100);
  $('#ldd').textContent = String(d.getUTCDate()).padStart(2, '0') + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.1941';
}, 110);
