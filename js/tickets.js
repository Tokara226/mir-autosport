"use strict";

    function Accumulator(startingValue) {
      this.value = startingValue;
      this.read = function (amount) {
        const num = Number(amount);
        if (!isNaN(num)) this.value += num;
      };
    }

    function isEmpty(obj) {
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) return false;
      }
      return true;
    }

    let cartItems = [
      { id: 'qatar-f1', name: 'Гран-при Катара 2026 (Formula 1)', price: 320, qty: 1 }
    ];

    function showNotification(options) {
      const div = document.createElement('div');
      div.className = 'notification';
      div.textContent = options.html || 'Корзина обновлена';
      document.body.append(div);
      setTimeout(function () { div.remove(); }, 1500);
    }

    function getSelectedTierMultiplier() {
      const checked = document.querySelector('input[name="seatTier"]:checked');
      return checked ? Number(checked.getAttribute('data-mult')) || 1 : 1;
    }

    function getSelectedTierLabel() {
      const checked = document.querySelector('input[name="seatTier"]:checked');
      if (!checked) return 'Общий доступ (×1.0)';
      if (checked.value === 'grandstand') return 'Главная трибуна (×1.5)';
      if (checked.value === 'paddock') return 'Paddock Club (×2.4)';
      return 'Общий доступ (×1.0)';
    }

    function getSelectedExtrasSum() {
      let extra = 0;
      const labels = [];
      const pit = document.getElementById('opt-pitwalk');
      const park = document.getElementById('opt-parking');
      if (pit.checked) { extra += Number(pit.getAttribute('data-extra')); labels.push('Пит-лейн'); }
      if (park.checked) { extra += Number(park.getAttribute('data-extra')); labels.push('Парковка P1'); }
      return { sum: extra, text: labels.length ? labels.join(', ') : 'Нет' };
    }

    function renderCart() {
      const listEl = document.getElementById('cart-items-list');
      const totalAcc = new Accumulator(0);
      const tierMult = getSelectedTierMultiplier();
      let totalQty = 0;

      if (cartItems.length === 0) {
        listEl.innerHTML = '<li style="padding: 16px; text-align: center; font-size: 12.5px; color: var(--text-muted); background: var(--bg-elevated); border-radius: var(--radius-sm);">Корзина пуста. Перетащите карточку билета сюда.</li>';
      } else {
        listEl.innerHTML = cartItems.map(function (item) {
          const unitAdjusted = Math.round(item.price * tierMult);
          const rowSum = unitAdjusted * item.qty;
          totalAcc.read(rowSum);
          totalQty += item.qty;

          return '<li class="cart-item-row" data-cart-id="' + item.id + '">' +
            '<div>' +
              '<div class="cart-item-title">' + item.name + '</div>' +
              '<div class="cart-item-sub">' + unitAdjusted + ' € × ' + item.qty + ' = ' + rowSum + ' €</div>' +
            '</div>' +
            '<div style="display: flex; align-items: center; gap: 6px;">' +
              '<div class="qty-controls">' +
                '<button type="button" class="qty-btn" data-cart-action="dec">−</button>' +
                '<span style="font-family: var(--font-mono); font-size: 12.5px;">' + item.qty + '</span>' +
                '<button type="button" class="qty-btn" data-cart-action="inc">+</button>' +
              '</div>' +
              '<button type="button" class="remove-item-btn" data-cart-action="del" aria-label="Удалить">✕</button>' +
            '</div>' +
          '</li>';
        }).join('');
      }

      const extras = getSelectedExtrasSum();
      if (cartItems.length > 0 && extras.sum > 0) totalAcc.read(extras.sum);

      document.getElementById('cart-items-count').textContent = 'Позиций: ' + cartItems.length + ' (' + totalQty + ' шт.)';
      document.getElementById('cart-total-sum').textContent = totalAcc.value + ' €';

      document.getElementById('pass-preview-tier').textContent = getSelectedTierLabel();
      document.getElementById('pass-preview-qty').textContent = totalQty + ' шт.';
      document.getElementById('pass-preview-extras').textContent = extras.text;
      document.getElementById('pass-preview-total').textContent = totalAcc.value + ' €';
    }

    function addTicketToCart(id, name, price) {
      const existing = cartItems.find(function (c) { return c.id === id; });
      if (existing) existing.qty += 1;
      else cartItems.push({ id: id, name: name, price: Number(price), qty: 1 });
      renderCart();
      showNotification({ html: 'Добавлено в корзину: ' + name });
    }

    document.getElementById('cart-items-list').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-cart-action]');
      if (!btn) return;
      const row = btn.closest('li[data-cart-id]');
      if (!row) return;
      const id = row.getAttribute('data-cart-id');
      const action = btn.getAttribute('data-cart-action');
      const idx = cartItems.findIndex(function (c) { return c.id === id; });
      if (idx === -1) return;

      if (action === 'inc') cartItems[idx].qty += 1;
      else if (action === 'dec') {
        if (cartItems[idx].qty > 1) cartItems[idx].qty -= 1;
        else cartItems.splice(idx, 1);
      } else if (action === 'del') cartItems.splice(idx, 1);
      renderCart();
    });

    document.getElementById('clear-cart-btn').addEventListener('click', function () {
      cartItems = [];
      renderCart();
    });

    // Drag'n'Drop карточек в корзину
    (function initTicketDragAndDrop() {
      const catalog = document.getElementById('tickets-catalog');
      const dropzone = document.getElementById('cart-dropzone');

      catalog.addEventListener('click', function (e) {
        const addBtn = e.target.closest('.add-ticket-btn');
        if (!addBtn) return;
        const card = addBtn.closest('.ticket-card');
        if (!card) return;
        addTicketToCart(
          card.getAttribute('data-ticket-id'),
          card.getAttribute('data-ticket-name'),
          card.getAttribute('data-ticket-price')
        );
      });

      catalog.addEventListener('mousedown', function (e) {
        if (e.target.closest('.add-ticket-btn')) return;
        const card = e.target.closest('.ticket-card');
        if (!card) return;
        e.preventDefault();

        const ticketId = card.getAttribute('data-ticket-id');
        const ticketName = card.getAttribute('data-ticket-name');
        const ticketPrice = card.getAttribute('data-ticket-price');

        const ghost = document.createElement('div');
        ghost.className = 'ticket-drag-ghost';
        ghost.innerHTML =
          '<div style="font-size: 13px; font-weight: 700; color: #f5f4ef;">' + ticketName + '</div>' +
          '<div style="font-family: var(--font-mono); font-size: 12px; color: #d8ae80; margin-top: 4px;">' + ticketPrice + ' € • Перетащите в корзину</div>';

        function moveGhost(x, y) {
          ghost.style.left = (x - 120) + 'px';
          ghost.style.top = (y - 24) + 'px';
        }

        document.body.append(ghost);
        moveGhost(e.clientX, e.clientY);

        let isOverDropzone = false;

        function onMouseMove(me) {
          moveGhost(me.clientX, me.clientY);
          ghost.style.display = 'none';
          const below = document.elementFromPoint(me.clientX, me.clientY);
          ghost.style.display = 'block';
          isOverDropzone = Boolean(below && below.closest('#cart-dropzone'));
          dropzone.classList.toggle('drop-active', isOverDropzone);
        }

        function onMouseUp() {
          document.removeEventListener('mousemove', onMouseMove);
          document.removeEventListener('mouseup', onMouseUp);
          ghost.remove();
          dropzone.classList.remove('drop-active');
          if (isOverDropzone) addTicketToCart(ticketId, ticketName, ticketPrice);
        }

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
      });
    })();

    // Капча (буквы -> N + M)
    let captchaMode = 'letters';
    let expectedCaptchaAnswer = '';
    let isCaptchaVerified = false;

    function generateLettersCaptcha() {
      const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
      let code = '';
      for (let i = 0; i < 5; i++) code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
      captchaMode = 'letters';
      expectedCaptchaAnswer = code;
      isCaptchaVerified = false;
      document.getElementById('captcha-code-display').textContent = code;
      document.getElementById('captcha-prompt-label').textContent = 'Проверка: введите буквы с учетом регистра';
      document.getElementById('captcha-status').textContent = '';
      document.getElementById('captcha-status').className = 'captcha-status';
    }

    function generateMathCaptcha() {
      const n = Math.floor(Math.random() * 18) + 4;
      const m = Math.floor(Math.random() * 15) + 3;
      captchaMode = 'math';
      expectedCaptchaAnswer = String(n + m);
      isCaptchaVerified = false;
      document.getElementById('captcha-code-display').textContent = n + ' + ' + m;
      document.getElementById('captcha-prompt-label').textContent = 'Запасная проверка: вычислите сумму N + M';
    }

    function verifyCaptchaInput() {
      const userVal = document.getElementById('captcha-input').value.trim();
      const statusEl = document.getElementById('captcha-status');

      if (!userVal) {
        statusEl.textContent = 'Введите проверочный код перед отправкой.';
        statusEl.className = 'captcha-status err';
        isCaptchaVerified = false;
        return false;
      }

      if (userVal === expectedCaptchaAnswer) {
        statusEl.textContent = 'Проверка пройдена — форма готова к отправке.';
        statusEl.className = 'captcha-status ok';
        isCaptchaVerified = true;
        return true;
      }

      isCaptchaVerified = false;
      statusEl.textContent = captchaMode === 'letters'
        ? 'Буквы введены неверно. Решите выражение:'
        : 'Неверная сумма. Попробуйте новое выражение:';
      statusEl.className = 'captcha-status err';
      document.getElementById('captcha-input').value = '';
      generateMathCaptcha();
      return false;
    }

    document.getElementById('refresh-captcha-btn').addEventListener('click', function () {
      document.getElementById('captcha-input').value = '';
      generateLettersCaptcha();
    });
    document.getElementById('verify-captcha-btn').addEventListener('click', verifyCaptchaInput);

    document.getElementById('buyer-name').addEventListener('input', function (e) {
      document.getElementById('pass-preview-owner').textContent = e.target.value.trim() || 'Не указан';
    });
    document.getElementById('main-event-select').addEventListener('change', function (e) {
      document.getElementById('pass-preview-event').textContent = e.target.value;
    });
    document.querySelectorAll('input[name="seatTier"], #opt-pitwalk, #opt-parking').forEach(function (inp) {
      inp.addEventListener('change', renderCart);
    });

    document.getElementById('ticket-order-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const cartMap = {};
      cartItems.forEach(function (item) { cartMap[item.id] = item.qty; });
      const confirmBox = document.getElementById('pass-confirm-status');

      if (isEmpty(cartMap)) {
        confirmBox.className = 'e-pass-status';
        confirmBox.textContent = 'Корзина пуста: добавьте хотя бы один билет.';
        showNotification({ html: 'Добавьте билет в корзину' });
        return;
      }
      if (!isCaptchaVerified && !verifyCaptchaInput()) return;

      const ownerName = document.getElementById('buyer-name').value.trim();
      const orderNum = 'FIA-' + Math.floor(100000 + Math.random() * 900000);
      confirmBox.className = 'e-pass-status confirmed';
      confirmBox.textContent = 'Электронный пропуск №' + orderNum + ' сформирован для ' + ownerName + '.';
      showNotification({ html: 'Пропуск ' + orderNum + ' сформирован!' });
    });

    document.getElementById('ticket-order-form').addEventListener('reset', function () {
      setTimeout(function () {
        document.getElementById('pass-preview-owner').textContent = 'Не указан';
        document.getElementById('pass-preview-event').textContent = document.getElementById('main-event-select').value;
        document.getElementById('pass-confirm-status').className = 'e-pass-status';
        document.getElementById('pass-confirm-status').textContent = 'Ожидание заполнения формы и подтверждения проверочного кода.';
        generateLettersCaptcha();
        renderCart();
      }, 0);
    });



    window.addEventListener('DOMContentLoaded', function () {
      generateLettersCaptcha();
      renderCart();
    });
