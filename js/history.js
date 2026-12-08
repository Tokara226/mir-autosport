"use strict";

    const erasData = [
      {
        year: 1950,
        cat: 'f1',
        series: 'Формула-1 • Истоки',
        title: 'Первый чемпионат мира в Сильверстоуне',
        car: 'Alfa Romeo Tipo 158',
        desc: '13 мая 1950 года на аэродромном кольце Сильверстоун в присутствии короля Георга VI стартовал первый чемпионат мира Формулы-1. Победу одержал Джузеппе Фарина на Alfa Romeo Tipo 158, став первым чемпионом мира.',
        power: '350 л.с.',
        weight: '700 кг'
      },
      {
        year: 1966,
        cat: 'lemans',
        series: '24 часа Ле-Мана',
        title: 'Исторический тройной финиш Ford GT40 Mk II',
        car: 'Ford GT40 Mk II',
        desc: 'После напряженной борьбы под проливным ночным дождем в Ле-Мане прототипы Ford GT40 Mk II заняли весь подиум: первыми стали Брюс Макларен и Крис Эймон, вторыми — Кен Майлз и Денни Халм, третьими — Ронни Бакнем и Дик Хатчерсон.',
        power: '485 л.с.',
        weight: '1217 кг'
      },
      {
        year: 1986,
        cat: 'wrc',
        series: 'FIA WRC • Группа B',
        title: 'Апогей раллийной Группы B — Lancia Delta S4',
        car: 'Lancia Delta S4 Works',
        desc: 'Самая радикальная эпоха мирового ралли (1982–1986). Заводская Lancia Delta S4 весила всего 890 кг, имела полный привод и мотор 1,759 л с двойным наддувом на 480 л.с., на котором Хенри Тойвонен выиграл Ралли Монте-Карло 1986.',
        power: '480 л.с.',
        weight: '890 кг'
      },
      {
        year: 2004,
        cat: 'f1',
        series: 'Формула-1 • Эра V10',
        title: 'Вершина атмосферных моторов — Ferrari F2004',
        car: 'Ferrari F2004',
        desc: 'Один из самых быстрых болидов в истории: при массе всего 605 кг трехлитровый атмосферный V10 развивал 865 л.с. в гонке и до 940 л.с. в квалификации, принеся Михаэлю Шумахеру седьмой чемпионский титул.',
        power: '865–940 л.с.',
        weight: '605 кг'
      },
      {
        year: 2026,
        cat: 'f1',
        series: 'Формула-1 • Новый регламент',
        title: 'Эра активной аэродинамики и усиленного гибрида',
        car: 'Болид FIA F1-2026',
        desc: 'Коренная смена правил: минимальная масса снижена до 768 кг, электромотор MGU-K выдает 350 кВт, а переднее и заднее антикрылья меняют угол наклона на прямых ради обгонов и экономии энергии.',
        power: '~1000 л.с.',
        weight: '768 кг'
      }
    ];

    let activeCat = 'all';
    let sortDir = 'asc';

    function revealVisibleEraCards() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll('.era-card').forEach(function (card) {
        if (card.getBoundingClientRect().top < vh - 40) {
          card.classList.add('revealed');
        }
      });
    }

    function renderTimeline() {
      const list = erasData.filter(function (item) {
        return activeCat === 'all' || item.cat === activeCat;
      }).slice();

      list.sort(function (a, b) {
        return sortDir === 'asc' ? a.year - b.year : b.year - a.year;
      });

      document.getElementById('timeline-track').innerHTML = list.map(function (era) {
        return '<article class="era-card">' +
          '<div>' +
            '<div class="era-year-badge">' + era.year + '</div>' +
            '<span class="era-series-tag">' + era.series + '</span>' +
          '</div>' +
          '<div>' +
            '<h3 class="era-title">' + era.title + '</h3>' +
            '<p class="era-desc">' + era.desc + '</p>' +
          '</div>' +
          '<div class="era-specs-mini">' +
            '<div>Автомобиль: <strong>' + era.car + '</strong></div>' +
            '<div>Мощность: <strong>' + era.power + '</strong></div>' +
            '<div>Масса: <strong>' + era.weight + '</strong></div>' +
          '</div>' +
        '</article>';
      }).join('');

      revealVisibleEraCards();
    }

    document.getElementById('era-cat-filters').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      document.querySelectorAll('#era-cat-filters .btn-sm').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderTimeline();
    });

    document.getElementById('sort-chrono-asc').addEventListener('click', function () {
      sortDir = 'asc';
      this.classList.add('active');
      document.getElementById('sort-chrono-desc').classList.remove('active');
      renderTimeline();
    });

    document.getElementById('sort-chrono-desc').addEventListener('click', function () {
      sortDir = 'desc';
      this.classList.add('active');
      document.getElementById('sort-chrono-asc').classList.remove('active');
      renderTimeline();
    });

    function handlePageScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.round((scrollY / docH) * 100)) : 0;
      document.getElementById('reading-progress-bar').style.width = pct + '%';

      revealVisibleEraCards();
    }

    window.addEventListener('scroll', handlePageScroll, { passive: true });

    // Подтверждение перехода по внешним архивным ссылкам внутри #contents
    const leaveModal = document.getElementById('confirm-leave-modal');
    const leaveGo = document.getElementById('confirm-leave-go');

    document.getElementById('contents').addEventListener('click', function (e) {
      const link = e.target.closest('a[href]');
      if (!link) return;
      e.preventDefault();
      const url = link.getAttribute('href');
      document.getElementById('leave-modal-url').textContent = url;
      leaveGo.setAttribute('href', url);
      leaveModal.classList.add('open');
    });

    function closeLeave() {
      leaveModal.classList.remove('open');
    }
    document.getElementById('leave-close-btn').addEventListener('click', closeLeave);
    document.getElementById('confirm-leave-cancel').addEventListener('click', closeLeave);
    leaveGo.addEventListener('click', closeLeave);



    window.addEventListener('DOMContentLoaded', function () {
      renderTimeline();
      handlePageScroll();
    });
