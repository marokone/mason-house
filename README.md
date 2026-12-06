# MASON HOUSE

Инвестиционный дом. Коммерческая и частная премиальная недвижимость.
Москва · Дубай · Лиссабон.

Статический сайт-визитка (RU/EN, 4 страницы) с асимметричной редакционной сеткой
в эстетике kellywearstler.com, точечным глубоким изумрудом и smooth-scroll.

---

## Стек

| Слой | Технология | Заметка |
|---|---|---|
| Разметка | `index.html` | один файл, без сборки |
| Стили | `assets/styles.css` | CSS custom properties, `clamp()`, 12-колонная сетка |
| Скрипты | `assets/script.js` | переключатель страниц, RU/EN, IntersectionObserver, drawer |
| Smooth-scroll | [Lenis](https://github.com/studio-freight/lenis) 1.1.20 | CDN, graceful fallback на native |
| Шрифты | Cormorant Garamond + Jost | Google Fonts |
| Админка | [Decap CMS](https://decapcms.org/) 3.4.0 | CDN, в `/admin/`, коммитит в репо через GitHub OAuth |

**Node.js не требуется.** Сайт — чистая статика, работает на любом хостинге
(shared, Nginx, Apache, CDN, GitHub Pages, Netlify Drop, Vercel, Cloudflare Pages).

---

## Структура репозитория

```
mason-house/
├── index.html              # разметка сайта
├── assets/
│   ├── styles.css          # все стили (~20KB)
│   ├── script.js           # весь JS (~3KB)
│   └── uploads/            # (создаётся CMS) загруженные медиа
├── admin/
│   ├── index.html          # интерфейс Decap CMS
│   └── config.yml          # коллекции и поля CMS
├── content/                # (пока пусто) будущие редактируемые данные
│   └── README.md           # план миграции контента на CMS
├── README.md               # этот файл
└── .gitignore
```

---

## Запуск локально

Открыть `index.html` в браузере — он работает с `file://` (все ресурсы либо
относительные, либо с CDN). Для полноценной разработки (особенно для
проверки CMS в `/admin/`) лучше поднять любой статический сервер:

```bash
# Python (есть почти везде)
python3 -m http.server 8000

# или Node.js (если установлен)
npx serve .

# потом открыть
# http://localhost:8000        — сайт
# http://localhost:8000/admin/ — админка (требует GitHub OAuth)
```

---

## Деплой

### Вариант 1 — Netlify Drop (быстрее всего, 30 секунд)
1. Зайти на https://app.netlify.com/drop
2. Перетащить папку `mason-house/` целиком
3. Получить URL вида `https://mason-house-xxxx.netlify.app`
4. Для своего домена: Settings → Domain management → Add custom domain

### Вариант 2 — GitHub Pages (бесплатно, но репо должно стать публичным)
1. Settings → Pages → Source → Branch: `main` / `root`
2. Через минуту сайт откроется на `https://marokone.github.io/mason-house/`

### Вариант 3 — Vercel / Cloudflare Pages
- Подключить репо, framework = «Other», build command пустой, output dir = `.`

### Вариант 4 — обычный shared-хостинг (Beget/Timeweb/Reg.ru)
- Залить содержимое папки в `public_html/` через FTP или файловый менеджер.

---

## Админка (Decap CMS)

URL: `https://<домен>/admin/`

**Сейчас**: CMS-конфиг описывает будущие коллекции (settings, hero, statement,
about, portfolio items, gallery items, approach), но контент ещё захардкожен
в `index.html`. Поэтому админка открывается и показывает схему, но изменения
пока не отразятся на сайте — нужна миграция (см. ниже).

**Чтобы активировать запись через админку**:

1. Создать GitHub OAuth App:
   - Settings → Developer settings → OAuth Apps → New OAuth App
   - Homepage URL: `https://<домен>`
   - Authorization callback URL: `https://<домен>/callback`
   - Скопировать **Client ID**

2. В `admin/config.yml`:
   - `backend.name: github-gateway` → `github` (или `git-gateway` если есть Netlify Identity)
   - Вписать Client ID в `backend.app_id`

3. Выполнить миграцию контента (см. `content/README.md`): вынести тексты и
   данные в Markdown-файлы в `content/`, фронтенд переписать на fetch() этих
   файлов.

После этого заказчик сможет редактировать сайт без кода: логин через GitHub,
правит поля, нажимает Publish — изменения коммитятся в `main`, хостинг
автоматически пересобирает сайт.

---

## Roadmap

### Фаза 1 — завершено
- [x] Дизайн в эстетике Kelly Wearstler: 12-колонная асимметричная сетка
- [x] 4 страницы: Home, About, Portfolio, Contact
- [x] RU/EN переключатель с сохранением выбора (localStorage)
- [x] Smooth-scroll (Lenis) с native fallback
- [x] Reveal-анимации через IntersectionObserver
- [x] Точечный изумруд (`#0E4031`) — statement band, hero period, hover'ы
- [x] Sticky header с backdrop-filter
- [x] Responsive (1024px, 640px breakpoint'ы)
- [x] Форма обратной связи (визуальная заглушка, `onsubmit="return false"`)

### Фаза 2 — контентная миграция
- [ ] Вынести контент в `content/*.md` (см. `content/README.md`)
- [ ] Фронтенд переписать на fetch() Markdown + frontmatter
- [ ] Активировать GitHub OAuth для `/admin/`
- [ ] Подключить Formspree (или Netlify Forms) для формы

### Фаза 3 — полировка
- [ ] GSAP + ScrollTrigger (staggered reveal галереи, параллакс hero, pin statement)
- [ ] Синхронизация Lenis ↔ ScrollTrigger
- [ ] `prefers-reduced-motion` fallback
- [ ] Open Graph + Twitter Card meta
- [ ] `sitemap.xml`, `robots.txt`
- [ ] Lighthouse-аудит (target: 95+ на всех метриках)
- [ ] Реальные фото вместо Unsplash-плейсхолдеров

### Фаза 4 — опционально
- [ ] Отдельная страница Spaces (галерея как полноценный раздел)
- [ ] Кейсы под NDA с gated-доступом (форма → email с PDF)
- [ ] Мультиязычность: + арабский (для Дубая), + португальский (для Лиссабона)

---

## Лицензия

Код сайта — собственность MASON HOUSE. Шрифты (Cormorant Garamond, Jost) —
OFL. Изображения — плейсхолдеры с Unsplash, подлежат замене на реальные фото
объектов перед публикацией.
