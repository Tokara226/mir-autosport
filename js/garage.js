"use strict";

    const carsData = {
      f1: {
        kicker: 'Чемпионат мира Формулы-1',
        title: 'Болид Формулы-1 (Регламент 2026)',
        desc: 'Самый технологичный кольцевой автомобиль в мире. Построен с нуля ради максимальной скорости в поворотах: открытые колеса, открытый кокпит с дугой Halo и управляемые элементы крыльев.',
        highlights: [
          'Гибридная силовая установка: 1,6-литровый турбомотор V6 и мощный электромотор (350 кВт)',
          'Подвижные крылья автоматически снижают сопротивление воздуха на прямых',
          'Весь автомобиль весит всего 768 кг и разгоняется до 100 км/ч быстрее 2,5 секунд'
        ],
        engine: '1,6 л V6 Turbo + гибрид (~1000 л.с.)',
        drive: 'Задний, 8-ступенчатая КПП',
        weight: '768 кг',
        where: 'Гран-при Формулы-1 по всему миру',
      },
      hypercar: {
        kicker: 'Чемпионат мира на выносливость FIA WEC',
        title: 'Спортпрототип Ferrari 499P (Hypercar)',
        desc: 'Закрытый прототип, созданный специально для многочасовых марафонов вроде «24 часов Ле-Мана». В отличие от Формулы-1, здесь главная цель — не только скорость, но и надежность на дистанции свыше 5000 км подряд.',
        highlights: [
          'Закрытый кокпит с мощными светодиодными фарами для ночной езды на скорости свыше 330 км/ч',
          'Полный привод: бензиновый двигатель крутит задние колеса, а электромотор подключает передние',
          'Один автомобиль по очереди ведут три пилота, сменяя друг друга на пит-стопах'
        ],
        engine: '3,0 л V6 Twin-Turbo + ERS (670 л.с.)',
        drive: 'Полный (гибридная передняя ось)',
        weight: '1030 кг',
        where: '24 часа Ле-Мана и этапы FIA WEC',
      },
      rally1: {
        kicker: 'Чемпионат мира по ралли FIA WRC',
        title: 'Toyota GR Yaris Rally1',
        desc: 'Снаружи напоминает компактный городской хэтчбек, но внутри это полноценный гоночный прототип на трубчатой раме. Создан для прыжков с трамплинов, езды боком по гравию, льду и горному асфальту.',
        highlights: [
          'Длинноходная подвеска (до 270 мм) глотает камни, колеи и приземления после прыжков',
          'Постоянный полный привод позволяет уверенно разгоняться даже на снегу и мокрой глине',
          'В салоне два кресла: рядом с пилотом сидит штурман, диктующий каждый поворот по стенограмме'
        ],
        engine: '1,6 л турбо, 4 цилиндра (~380 л.с.)',
        drive: 'Полный, 5-ступенчатая секвентальная КПП',
        weight: '1180 кг',
        where: 'Ралли Монте-Карло, Финляндия, Сафари',
      },
      gt3: {
        kicker: 'Кузовные гонки Гран-туризмо',
        title: 'Спорткары категории FIA GT3',
        desc: 'Самый популярный гоночный класс в мире, где на одном стартовом поле встречаются McLaren, Ferrari, Porsche, Lamborghini и Aston Martin. Машины построены на базе серийных суперкаров, но полностью переработаны под трек.',
        highlights: [
          'Максимально узнаваемый облик дорожных суперкаров в сочетании с широким карбоновым обвесом',
          'Система баланса сил (BoP) уравнивает шансы машин с разными моторами — от V6 до V10',
          'Оснащены гоночными системами ABS и трекшн-контроля, что делает их доступными и для частных команд'
        ],
        engine: 'V6 / V8 / V10 (500–550 л.с. по регламенту)',
        drive: 'Задний, 6-ступенчатая КПП',
        weight: '1280 кг',
        where: '24 часа Нюрбургринга, Спа, Ле-Ман (LMGT3)',
      }
    };


const catalogPhotos = {"f1": {"url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/f/f0/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "local": "img/f1-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "author": "Steffen Prößdorf", "license": "CC BY-SA 4.0", "description": "Ferrari SF-24, Зандворт, 2024"}, "hypercar": {"url": "https://upload.wikimedia.org/wikipedia/commons/1/10/Ferrari_499P_at_the_Le_Mans_Museum.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/1/10/Ferrari_499P_at_the_Le_Mans_Museum.jpg", "local": "img/wec-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:Ferrari_499P_at_the_Le_Mans_Museum.jpg", "author": "DgOlsen", "license": "CC BY-SA 4.0", "description": "Ferrari 499P, музей Ле-Мана"}, "rally1": {"url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Toyota_2023_RE.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Toyota_2023_RE.jpg", "local": "img/wrc-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:Toyota_2023_RE.jpg", "author": "Kasepats", "license": "CC0 1.0", "description": "Toyota GR Yaris Rally1, сервисная зона Ралли Эстонии, 2023"}, "gt3": {"url": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "local": "img/gt3.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "author": "MarcelX42", "license": "CC BY-SA 4.0", "description": "Porsche 911 GT3 R №91, Спа, 2024"}};
const galleryPhotos = [{"url": "https://upload.wikimedia.org/wikipedia/commons/5/55/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3912_by_Stepro.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/5/55/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3912_by_Stepro.jpg", "local": "img/f1.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3912_by_Stepro.jpg", "author": "Steffen Prößdorf", "license": "CC BY-SA 4.0", "description": "Ferrari SF-24, Зандворт, 2024", "cat": "f1"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/f/f0/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "local": "img/f1-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3919_by_Stepro.jpg", "author": "Steffen Prößdorf", "license": "CC BY-SA 4.0", "description": "Ferrari SF-24, Зандворт, 2024", "cat": "f1"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/9/91/2024_24_Hours_of_Le_Mans_%2854093434907%29.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/9/91/2024_24_Hours_of_Le_Mans_%2854093434907%29.jpg", "local": "img/wec.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024_24_Hours_of_Le_Mans_%2854093434907%29.jpg", "author": "Mickael Le rouzic", "license": "CC BY 2.0", "description": "Ferrari 499P №50, Ле-Ман, 2024", "cat": "wec"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/1/10/Ferrari_499P_at_the_Le_Mans_Museum.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/1/10/Ferrari_499P_at_the_Le_Mans_Museum.jpg", "local": "img/wec-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:Ferrari_499P_at_the_Le_Mans_Museum.jpg", "author": "DgOlsen", "license": "CC BY-SA 4.0", "description": "Ferrari 499P, музей Ле-Мана", "cat": "wec"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/2023_Central_European_Rally_-_Ogier.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/a/a8/2023_Central_European_Rally_-_Ogier.jpg", "local": "img/wrc.jpg", "source": "https://commons.wikimedia.org/wiki/File:2023_Central_European_Rally_-_Ogier.jpg", "author": "Miloslav Rejha", "license": "см. лицензию на странице файла", "description": "Toyota GR Yaris Rally1, Центральноевропейское ралли, 2023", "cat": "wrc"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Toyota_2023_RE.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Toyota_2023_RE.jpg", "local": "img/wrc-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:Toyota_2023_RE.jpg", "author": "Kasepats", "license": "CC0 1.0", "description": "Toyota GR Yaris Rally1, сервисная зона Ралли Эстонии, 2023", "cat": "wrc"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "local": "img/gt3.jpg", "source": "https://commons.wikimedia.org/wiki/File:2024_6_Hours_of_Spa-Francorchamps_Manthey_EMA_Porsche_911_GT3_R_No.91_%28DSC02368%29.jpg", "author": "MarcelX42", "license": "CC BY-SA 4.0", "description": "Porsche 911 GT3 R №91, Спа, 2024", "cat": "gt3"}, {"url": "https://upload.wikimedia.org/wikipedia/commons/5/54/2025_Porsche_911_GT3_R_Rennsport.jpg", "original": "https://upload.wikimedia.org/wikipedia/commons/5/54/2025_Porsche_911_GT3_R_Rennsport.jpg", "local": "img/gt3-garage.jpg", "source": "https://commons.wikimedia.org/wiki/File:2025_Porsche_911_GT3_R_Rennsport.jpg", "author": "MrWalkr", "license": "CC BY-SA 4.0", "description": "Porsche 911 GT3 R Rennsport, выставка, 2025", "cat": "gt3"}];
const labels = {f1:'Формула-1',hypercar:'Hypercar',rally1:'Rally1',gt3:'GT3'};
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function picture(p) {return `<img src="${esc(p.url)}" data-local="${esc(p.local)}" alt="${esc(p.description)}" loading="lazy">`;}
function photoCaption(p) {return `${p.description} · ${p.author}`;}
function openLightbox(src, caption) {
 const image=document.getElementById('lightbox-img'); image.src=src; image.alt=caption;
 document.getElementById('lightbox-caption').textContent=caption;
 document.getElementById('lightbox-modal').classList.add('open');
 document.getElementById('lightbox-close').focus();
}
function renderCatalog() {
 document.getElementById('garage-catalog').innerHTML=Object.entries(carsData).map(([key,car],i)=>{
 const p=catalogPhotos[key];
 return `<article class="garage-car" id="car-${key}"><figure><button class="garage-photo-button" type="button" data-photo="${key}" aria-label="Увеличить фото: ${esc(p.description)}">${picture(p)}<span class="garage-photo-number">0${i+1}</span><span class="garage-expand">↗</span></button><figcaption><a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(photoCaption(p))}</a></figcaption></figure><div class="garage-car-body"><span class="page-kicker">${esc(labels[key])}</span><h3>${esc(car.title)}</h3><p>${esc(car.desc)}</p><dl class="garage-car-spec"><div><dt>Силовая установка</dt><dd>${esc(car.engine)}</dd></div><div><dt>Масса</dt><dd>${esc(car.weight)}</dd></div></dl><details><summary>Конструкция и особенности</summary><ul>${car.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul><p><strong>Привод:</strong> ${esc(car.drive)}</p><p><strong>Соревнования:</strong> ${esc(car.where)}</p></details></div></article>`;
 }).join('');
 const entries=Object.entries(carsData);
 document.getElementById('garage-table').innerHTML=`<thead><tr><th scope="col">Характеристика</th>${entries.map(([key])=>`<th scope="col">${labels[key]}</th>`).join('')}</tr></thead><tbody>${[['Силовая установка','engine'],['Привод','drive'],['Минимальная масса','weight'],['Гонки','where']].map(([label,key])=>`<tr><th scope="row">${label}</th>${entries.map(([,car])=>`<td>${esc(car[key])}</td>`).join('')}</tr>`).join('')}</tbody>`;
}
function renderGallery(category) {
 const list=category==='all'?galleryPhotos:galleryPhotos.filter(p=>p.cat===category);
 document.getElementById('gallery-grid').innerHTML=list.map(p=>`<figure class="gallery-item" data-src="${esc(p.url)}" data-cap="${esc(photoCaption(p))}" tabindex="0" role="button" aria-label="Увеличить фото: ${esc(p.description)}">${picture(p)}<figcaption>${esc(p.description)}<small>${esc(p.author)}</small></figcaption></figure>`).join('');
}
document.getElementById('garage-catalog').addEventListener('click',e=>{const b=e.target.closest('[data-photo]'); if(b){const p=catalogPhotos[b.dataset.photo];openLightbox(b.querySelector('img').src,photoCaption(p));}});
document.getElementById('systems-grid').addEventListener('click',e=>{const head=e.target.closest('.system-head');if(!head)return;const open=head.closest('.system-card').classList.toggle('open');head.querySelector('.system-toggle').textContent=open?'−':'+';head.setAttribute('aria-expanded',String(open));});
document.getElementById('gallery-filters').addEventListener('click',e=>{const b=e.target.closest('button[data-cat]');if(!b)return;document.querySelectorAll('#gallery-filters button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});renderGallery(b.dataset.cat);});
document.getElementById('gallery-grid').addEventListener('click',e=>{const f=e.target.closest('.gallery-item');if(f)openLightbox(f.querySelector('img').src,f.dataset.cap);});
document.getElementById('lightbox-close').addEventListener('click',()=>document.getElementById('lightbox-modal').classList.remove('open'));
document.getElementById('lightbox-modal').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.classList.remove('open');});
renderCatalog();renderGallery('all');
