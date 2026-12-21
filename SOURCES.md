# Происхождение материалов

Лицензия MIT в файле `LICENSE` покрывает **исходный код**: HTML, CSS,
JavaScript и скрипты в `tools/`. Картинки и тексты толкований — отдельный
разговор, и он здесь.

## Изображения карт — происхождение не установлено

В `img/cards` лежат 78 файлов 350x600 плюс рубашка. Откуда они взялись,
по самим файлам определить нельзя:

- EXIF пустой — ни автора, ни камеры, ни программы, ни даты;
- при 350x600 микротекст копирайта, если он на скане был, нечитаем;
- в истории репозитория все 79 файлов появляются одним коммитом `cc25f7e`
  с сообщением «Add files via upload» — источник там не назван.

Рисунки колоды Райдера — Уэйта — Смит изданы в 1909 году и находятся в
общественном достоянии: Памела Колман Смит умерла в 1951-м, и срок охраны
истёк везде, где он считается как жизнь автора плюс семьдесят лет. Но
общественное достояние у **рисунка** не делает свободным **конкретный файл**:
современное издание может быть перерисовано, а скан — сопровождаться
собственными условиями.

Поэтому: пока эти файлы не заменены, считать их свободными нельзя.

## Как это чинится

```
node tools/fetch-images.js --dry-run    только проверить
node tools/fetch-images.js              заменить и переписать этот файл
```

Скрипт берёт сканы с Викисклада, для каждого файла читает лицензию из
ответа API и отказывается качать что-либо, если хоть один файл не оказался
общественным достоянием. После успешной замены он перезаписывает этот файл
таблицей на 78 строк: карта, файл в репозитории, страница на Викискладе,
лицензия и автор — всё из ответов API, а не проставлено вручную.

Нужен доступ к `commons.wikimedia.org`. В окружении, где сеть закрыта
политикой прокси, скрипт остановится на HTTP 403 и ничего не заменит.

Если запускать негде — вкладка Actions, рабочий процесс «Картинки»: он
делает то же самое на раннере GitHub и открывает PR с результатом.

## Тексты толкований

Толкования лежат в `js/data/*.js` и попадают в `data/cards.json`. Их
происхождение так же не задокументировано: часть могла быть написана,
часть — заимствована из справочников. Пять старших арканов (Звезда, Луна,
Солнце, Суд, Мир) дописаны в этом репозитории.

Пока источник остальных не выяснен, MIT на них не распространяется.

## Астрологические соответствия

`js/data/correspondences.js` — таблица привязок по системе Золотой Зари.
Сами привязки — факты традиции, не объект авторского права; таблица собрана
здесь и покрывается MIT наравне с кодом.
# Практическое продолжение «Карты как зеркала»

Материалы `data/author-materials.json` созданы как дополнение к отредактированной авторской рукописи. 22 старших аркана сохраняют связь с главой 12, 56 младших развивают принципы главы 13; Ленорман связан с главой 14. Уроки соответствуют всем 34 главам. Практические метафоры, примеры, вопросы и упражнения — новые тексты, а не цитаты из внешних руководств.

Визуальные сцены относятся к колоде Райдера — Уэйта — Смит, используемой на сайте. Первичный ориентир: [A. E. Waite, The Pictorial Key to the Tarot](https://sacred-texts.com/tarot/pkt/index.htm), рисунки Памелы Колман-Смит. Предсказательные формулировки руководства не переносятся как факты о человеке; перевёрнутое положение используется как необязательный ракурс размышления.

Примеры сочетаний Ленорман — возможные связи тем, а не прогнозы или единый словарь всех школ. Источники исходной книги сохранены в её отдельном разделе.

`data/author-workbook.json` развивает тот же подход: 24 пары Таро, 8 учебных разборов и 8 уроков о придворных картах. Все ситуации и наборы карт придуманы специально для обучения; это не записи консультаций, цитаты из рукописи или результаты наблюдений за клиентами. Новые тексты используют образ карты для открытого вопроса, альтернативного прочтения и проверяемого небольшого действия. Названия и порядок позиций соответствуют `js/spreads.js`; предсказательные названия позиций поясняются как вопросы об условиях возможного продолжения. Придворные роли не закрепляются за полом или возрастом.

## Каталог раскладов 2026

`data/spread-library.json` содержит 20 руководств, включая 12 новых схем, и пояснения ко всем 116 позициям. Отбор выполнен 13 сентября 2026 года: поиск на 15 языках, итоговая библиография — 16 проверенных страниц на 9 языках. Сопоставимых открытых данных о мировой популярности отдельных раскладов не найдено; каталог отражает редакционный выбор распространённых семейств и их адаптаций.

Полный список ссылок, русские пояснения и происхождение каждой схемы доступны в самом каталоге. [Обзор и таблица адаптаций](docs/spreads-2026.md) фиксируют изменения числа и содержания позиций. Дополнительные тексты, вопросы и вымышленные примеры написаны для проекта; они не являются переводами или цитатами иностранных руководств и не выдаются за фрагменты авторской рукописи. Восемь прежних разборов связаны с практическим продолжением книги. Новые иллюстрации из внешних источников не загружались.

## Краткие значения арканов

Для атласа, сравнения и общих значений в раскладах использован [справочник arhangel.ru](https://arhangel.ru/temple.php?room=8). Сверены разделы [старших](https://arhangel.ru/temple.php?door=2&room=8) и [младших арканов](https://arhangel.ru/temple.php?door=3&room=8). В `js/arcana.js` хранятся краткие редакционные пересказы для 78 карт в двух положениях. Образы и ситуации переданы своими словами. Убраны категоричные прогнозы. Перевёрнутая карта может сохранять, усиливать или смягчать основной смысл.

Записи связаны с колодой по коду карты. Поле `door` указывает на конкретную статью. Порядок справочника отличается от порядка колоды, в частности у Силы и Справедливости. В приложении нет запросов к сайту источника. Подробные трактовки, тематические разделы, авторская книга и сохранённые записи дневника остаются самостоятельными материалами.

| Карта | Код проекта | Статья |
| --- | --- | --- |
| Шут | `major_arcana.00` | [4](https://arhangel.ru/temple.php?door=4&room=8) |
| Маг | `major_arcana.01` | [5](https://arhangel.ru/temple.php?door=5&room=8) |
| Верховная Жрица | `major_arcana.02` | [6](https://arhangel.ru/temple.php?door=6&room=8) |
| Императрица | `major_arcana.03` | [7](https://arhangel.ru/temple.php?door=7&room=8) |
| Император | `major_arcana.04` | [8](https://arhangel.ru/temple.php?door=8&room=8) |
| Иерофант | `major_arcana.05` | [9](https://arhangel.ru/temple.php?door=9&room=8) |
| Влюбленные | `major_arcana.06` | [10](https://arhangel.ru/temple.php?door=10&room=8) |
| Колесница | `major_arcana.07` | [11](https://arhangel.ru/temple.php?door=11&room=8) |
| Сила | `major_arcana.08` | [15](https://arhangel.ru/temple.php?door=15&room=8) |
| Отшельник | `major_arcana.09` | [13](https://arhangel.ru/temple.php?door=13&room=8) |
| Колесо Фортуны | `major_arcana.10` | [14](https://arhangel.ru/temple.php?door=14&room=8) |
| Справедливость | `major_arcana.11` | [12](https://arhangel.ru/temple.php?door=12&room=8) |
| Повешенный | `major_arcana.12` | [16](https://arhangel.ru/temple.php?door=16&room=8) |
| Смерть | `major_arcana.13` | [17](https://arhangel.ru/temple.php?door=17&room=8) |
| Умеренность | `major_arcana.14` | [18](https://arhangel.ru/temple.php?door=18&room=8) |
| Дьявол | `major_arcana.15` | [19](https://arhangel.ru/temple.php?door=19&room=8) |
| Башня | `major_arcana.16` | [20](https://arhangel.ru/temple.php?door=20&room=8) |
| Звезда | `major_arcana.17` | [21](https://arhangel.ru/temple.php?door=21&room=8) |
| Луна | `major_arcana.18` | [22](https://arhangel.ru/temple.php?door=22&room=8) |
| Солнце | `major_arcana.19` | [23](https://arhangel.ru/temple.php?door=23&room=8) |
| Суд | `major_arcana.20` | [24](https://arhangel.ru/temple.php?door=24&room=8) |
| Мир | `major_arcana.21` | [25](https://arhangel.ru/temple.php?door=25&room=8) |
| Туз Жезлов | `minor_arcana.wands.ace` | [72](https://arhangel.ru/temple.php?door=72&room=8) |
| Двойка Жезлов | `minor_arcana.wands.two` | [81](https://arhangel.ru/temple.php?door=81&room=8) |
| Тройка Жезлов | `minor_arcana.wands.three` | [80](https://arhangel.ru/temple.php?door=80&room=8) |
| Четверка Жезлов | `minor_arcana.wands.four` | [79](https://arhangel.ru/temple.php?door=79&room=8) |
| Пятерка Жезлов | `minor_arcana.wands.five` | [78](https://arhangel.ru/temple.php?door=78&room=8) |
| Шестерка Жезлов | `minor_arcana.wands.six` | [77](https://arhangel.ru/temple.php?door=77&room=8) |
| Семерка Жезлов | `minor_arcana.wands.seven` | [76](https://arhangel.ru/temple.php?door=76&room=8) |
| Восьмерка Жезлов | `minor_arcana.wands.eight` | [75](https://arhangel.ru/temple.php?door=75&room=8) |
| Девятка Жезлов | `minor_arcana.wands.nine` | [74](https://arhangel.ru/temple.php?door=74&room=8) |
| Десятка Жезлов | `minor_arcana.wands.ten` | [73](https://arhangel.ru/temple.php?door=73&room=8) |
| Паж Жезлов | `minor_arcana.wands.page` | [71](https://arhangel.ru/temple.php?door=71&room=8) |
| Рыцарь Жезлов | `minor_arcana.wands.knight` | [70](https://arhangel.ru/temple.php?door=70&room=8) |
| Королева Жезлов | `minor_arcana.wands.queen` | [69](https://arhangel.ru/temple.php?door=69&room=8) |
| Король Жезлов | `minor_arcana.wands.king` | [68](https://arhangel.ru/temple.php?door=68&room=8) |
| Туз Кубков | `minor_arcana.cups.ace` | [44](https://arhangel.ru/temple.php?door=44&room=8) |
| Двойка Кубков | `minor_arcana.cups.two` | [53](https://arhangel.ru/temple.php?door=53&room=8) |
| Тройка Кубков | `minor_arcana.cups.three` | [52](https://arhangel.ru/temple.php?door=52&room=8) |
| Четверка Кубков | `minor_arcana.cups.four` | [51](https://arhangel.ru/temple.php?door=51&room=8) |
| Пятерка Кубков | `minor_arcana.cups.five` | [50](https://arhangel.ru/temple.php?door=50&room=8) |
| Шестерка Кубков | `minor_arcana.cups.six` | [49](https://arhangel.ru/temple.php?door=49&room=8) |
| Семерка Кубков | `minor_arcana.cups.seven` | [48](https://arhangel.ru/temple.php?door=48&room=8) |
| Восьмерка Кубков | `minor_arcana.cups.eight` | [47](https://arhangel.ru/temple.php?door=47&room=8) |
| Девятка Кубков | `minor_arcana.cups.nine` | [46](https://arhangel.ru/temple.php?door=46&room=8) |
| Десятка Кубков | `minor_arcana.cups.ten` | [45](https://arhangel.ru/temple.php?door=45&room=8) |
| Паж Кубков | `minor_arcana.cups.page` | [43](https://arhangel.ru/temple.php?door=43&room=8) |
| Рыцарь Кубков | `minor_arcana.cups.knight` | [42](https://arhangel.ru/temple.php?door=42&room=8) |
| Королева Кубков | `minor_arcana.cups.queen` | [41](https://arhangel.ru/temple.php?door=41&room=8) |
| Король Кубков | `minor_arcana.cups.king` | [40](https://arhangel.ru/temple.php?door=40&room=8) |
| Туз Мечей | `minor_arcana.swords.ace` | [30](https://arhangel.ru/temple.php?door=30&room=8) |
| Двойка Мечей | `minor_arcana.swords.two` | [39](https://arhangel.ru/temple.php?door=39&room=8) |
| Тройка Мечей | `minor_arcana.swords.three` | [38](https://arhangel.ru/temple.php?door=38&room=8) |
| Четверка Мечей | `minor_arcana.swords.four` | [37](https://arhangel.ru/temple.php?door=37&room=8) |
| Пятерка Мечей | `minor_arcana.swords.five` | [36](https://arhangel.ru/temple.php?door=36&room=8) |
| Шестерка Мечей | `minor_arcana.swords.six` | [35](https://arhangel.ru/temple.php?door=35&room=8) |
| Семерка Мечей | `minor_arcana.swords.seven` | [34](https://arhangel.ru/temple.php?door=34&room=8) |
| Восьмерка Мечей | `minor_arcana.swords.eight` | [33](https://arhangel.ru/temple.php?door=33&room=8) |
| Девятка Мечей | `minor_arcana.swords.nine` | [32](https://arhangel.ru/temple.php?door=32&room=8) |
| Десятка Мечей | `minor_arcana.swords.ten` | [31](https://arhangel.ru/temple.php?door=31&room=8) |
| Паж Мечей | `minor_arcana.swords.page` | [29](https://arhangel.ru/temple.php?door=29&room=8) |
| Рыцарь Мечей | `minor_arcana.swords.knight` | [28](https://arhangel.ru/temple.php?door=28&room=8) |
| Королева Мечей | `minor_arcana.swords.queen` | [27](https://arhangel.ru/temple.php?door=27&room=8) |
| Король Мечей | `minor_arcana.swords.king` | [26](https://arhangel.ru/temple.php?door=26&room=8) |
| Туз Пентаклей | `minor_arcana.pentacles.ace` | [58](https://arhangel.ru/temple.php?door=58&room=8) |
| Двойка Пентаклей | `minor_arcana.pentacles.two` | [67](https://arhangel.ru/temple.php?door=67&room=8) |
| Тройка Пентаклей | `minor_arcana.pentacles.three` | [66](https://arhangel.ru/temple.php?door=66&room=8) |
| Четверка Пентаклей | `minor_arcana.pentacles.four` | [65](https://arhangel.ru/temple.php?door=65&room=8) |
| Пятерка Пентаклей | `minor_arcana.pentacles.five` | [64](https://arhangel.ru/temple.php?door=64&room=8) |
| Шестерка Пентаклей | `minor_arcana.pentacles.six` | [63](https://arhangel.ru/temple.php?door=63&room=8) |
| Семерка Пентаклей | `minor_arcana.pentacles.seven` | [62](https://arhangel.ru/temple.php?door=62&room=8) |
| Восьмерка Пентаклей | `minor_arcana.pentacles.eight` | [61](https://arhangel.ru/temple.php?door=61&room=8) |
| Девятка Пентаклей | `minor_arcana.pentacles.nine` | [60](https://arhangel.ru/temple.php?door=60&room=8) |
| Десятка Пентаклей | `minor_arcana.pentacles.ten` | [59](https://arhangel.ru/temple.php?door=59&room=8) |
| Паж Пентаклей | `minor_arcana.pentacles.page` | [57](https://arhangel.ru/temple.php?door=57&room=8) |
| Рыцарь Пентаклей | `minor_arcana.pentacles.knight` | [56](https://arhangel.ru/temple.php?door=56&room=8) |
| Королева Пентаклей | `minor_arcana.pentacles.queen` | [55](https://arhangel.ru/temple.php?door=55&room=8) |
| Король Пентаклей | `minor_arcana.pentacles.king` | [54](https://arhangel.ru/temple.php?door=54&room=8) |

## Фотографии новой главной

Три фотографии в `img/editorial/` созданы встроенным imagegen для PolkasTarot: руки с картами, макет книги «Карта как зеркало» и личный дневник. Это сгенерированные сцены, а не фотографии пользователя, реальных консультаций или печатного издания. Использованные промпты и варианты файлов описаны в [документации дизайна](docs/home-design.md). Изображения действующей колоды не заменялись. Овальный знак в `polkas-mark.svg` создан в коде.

## Фотографии внутренних разделов

Четыре редакционные фотографии reading-table, atlas-symbols, study-pages и morning-pause созданы встроенным imagegen для этого проекта. Они служат оформлением. Пути файлов и полные промпты: [docs/interior-design.md](docs/interior-design.md).
