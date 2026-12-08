"use strict";

    const circuitsData = {
      monza: {
        name: 'Autodromo Nazionale Monza',
        seriesTag: 'Италия • Открыт в 1922 году',
        desc: 'Один из старейших стационарных автодромов мира, построенный всего за 110 дней в королевском парке города Монца. Известен как «Храм скорости» благодаря длинным прямым, где машины развивают самые высокие скорости в календаре.',
        location: 'Монца (15 км от Милана)',
        length: '5,793 км',
        turns: '11 поворотов',
        events: 'Гран-при Италии F1, GT World Challenge',
        record: '53 круга (306,72 км)',
        type: 'Стационарный скоростной автодром',
        mapUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Monza_track_map.svg/960px-Monza_track_map.svg.png',
        mapCaption: 'Официальная схема конфигурации Autodromo Nazionale Monza',
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/27/Jenson_Button_%286147947061%29.jpg",
        photoCaption: "Монца: выход из Параболики, 2011 · Nic Redhead",
        facts: [
          {
            title: 'Королевский парк и старый овал',
            text: 'На территории автодрома до сих пор сохранился исторический бетонный овал с крутыми наклонными виражами, который использовался в гонках 1950–1960-х годов.'
          },
          {
            title: 'Подиум над стартовой прямой',
            text: 'Церемония награждения в Монце проходит на выносном балконе прямо над главной прямой, куда после финиша выбегают тысячи болельщиков.'
          },
          {
            title: 'Непрерывная история в Ф1',
            text: 'Автодром принимает Гран-при Италии с самого первого сезона чемпионата мира 1950 года (с единственным перерывом в 1980 году).'
          }
        ],
        geoRegion: 'Ломбардия, Италия',
        geoTitle: 'Parco di Monza, к северо-востоку от Милана',
        geoDesc: 'Добраться до автодрома удобно на пригородном поезде из центра Милана до станции Monza, откуда в дни гонок ходят специальные шаттлы к входам в парк.',
        geoMeta: '45.6156° N, 9.2811° E • Высота 162 м',
        iframeUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=9.2650%2C45.6050%2C9.3020%2C45.6320&layer=mapnik&marker=45.6156%2C9.2811'
      },
      spa: {
        name: 'Circuit de Spa-Francorchamps',
        seriesTag: 'Бельгия • Легендарная трасса в Арденнах',
        desc: 'Самая протяженная трасса современного календаря Формулы-1, проложенная по живописному рельефу Арденнских гор. Ее визитная карточка — крутой подъем Eau Rouge – Raidillon и непредсказуемая горная погода.',
        location: 'Ставело, провинция Льеж',
        length: '7,004 км',
        turns: '19 поворотов',
        events: 'Гран-при Бельгии F1, 6 часов Спа WEC, 24 часа Спа GT',
        record: '1:46.286 (В. Боттас, 2018)',
        type: 'Стационарная трасса с горным рельефом',
        mapUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Spa-Francorchamps_of_Belgium.svg/960px-Spa-Francorchamps_of_Belgium.svg.png',
        mapCaption: 'Схема 19 поворотов автодрома Circuit de Spa-Francorchamps',
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Francorchamps01.jpg",
        photoCaption: "Eau Rouge и Raidillon, Спа-Франкоршам · Vberger",
        facts: [
          {
            title: 'Микроклимат Арденн',
            text: 'Из-за длины круга свыше 7 км и лесистого рельефа на одной половине трассы может идти проливной дождь, пока на стартовой прямой светит солнце.'
          },
          {
            title: 'Перепад высот более 100 метров',
            text: 'Самая нижняя точка находится у ручья Eau Rouge, после чего асфальт резко уходит вверх почти на 40 метров к холму Raidillon.'
          },
          {
            title: 'От дорожного треугольника к автодрому',
            text: 'Изначально в 1921 году гонки проходили по 14-километровому треугольнику обычных дорог между городами Франкоршам, Мальмеди и Ставело.'
          }
        ],
        geoRegion: 'Валлония, Бельгия',
        geoTitle: 'Арденнский массив (Francorchamps / Stavelot)',
        geoDesc: 'Автодром находится в лесной зоне недалеко от курортного города Спа и границы с Германией, в часе езды от Льежа и Аахена.',
        geoMeta: '50.4372° N, 5.9714° E • Перепад высот 102 м',
        iframeUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=5.9520%2C50.4220%2C5.9900%2C50.4500&layer=mapnik&marker=50.4372%2C5.9714'
      },
      lemans: {
        name: 'Circuit de la Sarthe (Le Mans)',
        seriesTag: 'Франция • Дом марафона «24 часа Ле-Мана» с 1923 года',
        desc: 'Уникальное 13,6-километровое полустационарное кольцо на западе Франции. Около трети дистанции проходит по постоянному автодрому Bugatti, а остальные две трети — по обычным загородным шоссе, которые перекрывают ради гонки.',
        location: 'Ле-Ман, департамент Сарта',
        length: '13,626 км',
        turns: '38 поворотов',
        events: '24 часа Ле-Мана (FIA WEC)',
        record: '3:17.297 (М. Конвей, 2019)',
        type: 'Полустационарное кольцо (трек + шоссе)',
        mapUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Circuit_de_la_Sarthe_track_map.svg',
        mapCaption: 'Схема конфигурации трассы Circuit de la Sarthe (13,626 км)',
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Night_view_of_the_pit_straight_at_the_2023_Le_Mans_%2853469109972%29.jpg",
        photoCaption: "Стартовая прямая Ле-Мана ночью, 2023 · Martin Lee",
        facts: [
          {
            title: 'Дороги общего пользования',
            text: 'Большую часть года по легендарной прямой Hunaudières (Mulsanne) ездят обычные гражданские автомобили и грузовики — трассой она становится лишь в июне.'
          },
          {
            title: 'Символ марафона — мост Dunlop',
            text: 'Пешеходный мост в форме гигантской шины возвышается над первым подъемом после старта и является самой узнаваемой точкой Ле-Мана.'
          },
          {
            title: 'Испытание ночью и днем',
            text: 'За сутки экипажи из трех пилотов проезжают свыше 5000 километров — это больше, чем дистанция шестнадцати Гран-при Формулы-1.'
          }
        ],
        geoRegion: 'Земли Луары, Франция',
        geoTitle: 'Южный пригород Ле-Мана (Circuit de la Sarthe)',
        geoDesc: 'Из Парижа до Ле-Мана идет скоростной поезд TGV (около 55 минут), а от вокзала прямо ко входу на автодром ходит городской трамвай.',
        geoMeta: '47.9500° N, 0.2075° E • Длина 13,626 км',
        iframeUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=0.1800%2C47.9150%2C0.2400%2C47.9750&layer=mapnik&marker=47.9500%2C0.2075'
      },
      nurburgring: {
        name: 'Nürburgring Nordschleife',
        seriesTag: 'Германия • «Северная петля» (построена в 1927 году)',
        desc: 'Самая сложная и длинная гоночная трасса Европы, проложенная вокруг средневекового замка Нюрбург в горах Айфель. Трехкратный чемпион Ф1 Джеки Стюарт прозвал ее «Зеленым адом» за узкое полотно, слепые повороты и близость отбойников.',
        location: 'Нюрбург, Рейнланд-Пфальц',
        length: '20,832 км',
        turns: '154 поворота',
        events: '24 часа Нюрбургринга, серия NLS (GT3)',
        record: '162 круга (рекорд 24ч GT3, 2023)',
        type: 'Горный стационарный автодром',
        mapUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/N%C3%BCrburgring_-_Nordschleife.svg',
        mapCaption: 'Схема Nürburgring Nordschleife и современного кольца GP-Strecke',
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/Nordschleife_Br%C3%BCnnchen_201204061.JPG",
        photoCaption: "Участок Brünnchen, Северная петля Нюрбургринга · BedaNo1",
        facts: [
          {
            title: 'Тестовый полигон для всей индустрии',
            text: 'Почти все ведущие автопроизводители мира настраивают здесь подвеску и ставят официальные рекорды круга для своих спортивных моделей.'
          },
          {
            title: 'Открыт для обычных водителей',
            text: 'В дни «туристических заездов» (Touristenfahrten) проехать круг по легендарной Северной петле может любой желающий на дорожном автомобиле.'
          },
          {
            title: 'Бетонный бэнкинг Karussell',
            text: 'Один из самых знаменитых поворотов мира выложен наклонными бетонными плитами, позволяющими машинам буквально «нырять» внутрь виража.'
          }
        ],
        geoRegion: 'Рейнланд-Пфальц, Германия',
        geoTitle: 'Горный массив Айфель (Nürburg / Adenau)',
        geoDesc: 'Расположен примерно в 70 км к югу от Кёльна и Бонна. Вокруг трассы десятки живописных зрительских точек в лесу вдоль всей 20-километровой петли.',
        geoMeta: '50.3356° N, 6.9475° E • Перепад высот ~300 м',
        iframeUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=6.9150%2C50.3150%2C6.9850%2C50.3650&layer=mapnik&marker=50.3356%2C6.9475'
      }
    };

    let currentTrack = 'monza';
    let visualMode = 'map';

    function updateVisual() {
      const t = circuitsData[currentTrack];
      const img = document.getElementById('track-visual-img');
      if (visualMode === 'map') {
        img.src = t.mapUrl;
        img.alt = t.mapCaption;
        img.classList.add('map-mode');
        document.getElementById('track-caption').textContent = t.mapCaption;
      } else {
        img.src = t.photoUrl;
        img.alt = t.photoCaption;
        img.classList.remove('map-mode');
        document.getElementById('track-caption').textContent = t.photoCaption;
      }
    }

    function renderCircuit(key) {
      if (!circuitsData[key]) return;
      currentTrack = key;
      const t = circuitsData[key];

      document.querySelectorAll('#circuit-selector .circuit-select-card').forEach(function (card) {
        card.classList.toggle('active', card.getAttribute('data-track') === key);
      });

      document.getElementById('p-series').textContent = t.seriesTag;
      document.getElementById('p-title').textContent = t.name;
      document.getElementById('p-desc').textContent = t.desc;
      document.getElementById('p-location').textContent = t.location;
      document.getElementById('p-length').textContent = t.length;
      document.getElementById('p-turns').textContent = t.turns;
      document.getElementById('p-events').textContent = t.events;
      document.getElementById('p-record').textContent = t.record;
      document.getElementById('p-type').textContent = t.type;

      document.getElementById('facts-heading').textContent = 'Чем знаменит автодром ' + t.name;
      document.getElementById('facts-grid').innerHTML = t.facts.map(function (f) {
        return '<article class="fact-card"><h3>' + f.title + '</h3><p>' + f.text + '</p></article>';
      }).join('');

      document.getElementById('geo-region').textContent = t.geoRegion;
      document.getElementById('geo-title').textContent = t.geoTitle;
      document.getElementById('geo-desc').textContent = t.geoDesc;
      document.getElementById('geo-meta').textContent = t.geoMeta;
      document.getElementById('geo-iframe').src = t.iframeUrl;

      updateVisual();
    }

    document.getElementById('circuit-selector').addEventListener('click', function (e) {
      const card = e.target.closest('.circuit-select-card');
      if (!card) return;
      renderCircuit(card.getAttribute('data-track'));
    });

    document.getElementById('view-map-btn').addEventListener('click', function () {
      visualMode = 'map';
      this.classList.add('active');
      document.getElementById('view-photo-btn').classList.remove('active');
      updateVisual();
    });

    document.getElementById('view-photo-btn').addEventListener('click', function () {
      visualMode = 'photo';
      this.classList.add('active');
      document.getElementById('view-map-btn').classList.remove('active');
      updateVisual();
    });

    // Лайтбокс увеличения схемы или фотографии
    document.getElementById('track-stage').addEventListener('click', function () {
      const img = document.getElementById('track-visual-img');
      const lbImg = document.getElementById('lightbox-img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbImg.style.background = visualMode === 'map' ? '#FFFFFF' : '#151517';
      document.getElementById('lightbox-caption').textContent = document.getElementById('track-caption').textContent;
      document.getElementById('lightbox-modal').classList.add('open');
    });

    document.getElementById('lightbox-close').addEventListener('click', function () {
      document.getElementById('lightbox-modal').classList.remove('open');
    });

    document.getElementById('lightbox-modal').addEventListener('click', function (e) {
      if (e.target === this) this.classList.remove('open');
    });



    window.addEventListener('DOMContentLoaded', function () {
      renderCircuit('monza');
    });
