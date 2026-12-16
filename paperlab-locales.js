// Catalogue order: English, Russian, Spanish. German source strings are the keys.
// Key analysis translations by source text so edited entries never show a stale translation.
const paperLabLocales = {
  ui: {
    "{0}× schlechtere Linie": ["{0}× worse line", "{0}× линия хуже", "{0}× peor línea"],
    "gekostet: {0}": ["cost: {0}", "стоило: {0}", "costó: {0}"],
    "{0}× bessere Linie": ["{0}× better line", "{0}× линия лучше", "{0}× mejor línea"],
    "gerettet: {0}": ["saved: {0}", "спасло: {0}", "salvó: {0}"],
    "Ø Quote {0} vs. Tipster": ["avg. odds {0} vs. tipster", "ср. кэф {0} к типстеру", "cuota media {0} vs. tipster"],
    "Originallinien": ["original lines", "исходные линии", "líneas originales"],
    "Linien-Check": ["Line check", "Сверка линий", "Control de líneas"],
    "Vergleich deiner gespielten Linie und Quote mit dem Original-Tipp": ["Your played line and odds compared with the original pick", "Сравнение вашей линии и коэффициента с исходным прогнозом", "Tu línea y cuota jugadas frente al pronóstico original"],
    "Läuft": ["Live", "Идёт", "En juego"],
    "in {0}": ["in {0}", "через {0}", "en {0}"],
    "{0} laufen": ["{0} live", "{0} идут", "{0} en juego"],
    "1 offener Tipp": ["1 open pick", "1 открытая ставка", "1 pronóstico abierto"],
    "Max. möglich": ["Max. possible", "Макс. возможно", "Máx. posible"],
    "wenn alle treffen": ["if all hit", "если все зайдут", "si aciertan todos"],
    "Nächster Tip-off": ["Next tip-off", "Следующее начало", "Próximo inicio"],
    "Möglich {0}": ["Possible {0}", "Возможно {0}", "Posible {0}"],
    "Original-Tipp: Linie {0}, Quote {1}": ["Original pick: line {0}, odds {1}", "Исходный прогноз: линия {0}, кэф {1}", "Pronóstico original: línea {0}, cuota {1}"],
    "Boxscore": ["Box score","Протокол","Estadísticas"],
    "{0} richtig": ["{0} legs hit","{0} исходов угадано","{0} aciertos"],

    "{0} gewertete Tipps an einem Spieltag · Die Werte zeigen den bisherigen Verlauf.": ["{0} decided picks on one game day · Figures reflect results to date.", "{0} ставок с исходом за один игровой день · Показаны результаты на текущую дату.", "{0} apuestas decididas en una jornada · Las cifras reflejan los resultados hasta hoy."],
    "Expert NBA · Wettjournal": ["Expert NBA · Betting journal", "Expert NBA · Журнал ставок", "Expert NBA · Diario de apuestas"],
    "Persönliches Journal": ["Personal journal", "Личный журнал", "Diario personal"],
    "Leseansicht": ["Read-only", "Только просмотр", "Solo lectura"],
    "Dieses Journal ist unabhängig von der NBA und der EuroLeague.": ["This journal is independent of the NBA and EuroLeague.", "Этот журнал не связан с НБА и Евролигой.", "Este diario es independiente de la NBA y la Euroliga."],
    "Kombi": ["Double", "Экспресс", "Doble"],
    "Expert NBA · Privates Journal": ["Expert NBA · Private journal", "Expert NBA · Личный журнал", "Expert NBA · Diario privado"],
    "Expert NBA · Privates Wettjournal": ["Expert NBA · Private betting journal", "Expert NBA · Личный журнал ставок", "Expert NBA · Diario privado de apuestas"],
    "Dieses private Journal ist unabhängig von der NBA und der EuroLeague.": ["This private journal is independent of the NBA and EuroLeague.", "Этот личный журнал не связан с НБА и Евролигой.", "Este diario privado es independiente de la NBA y la Euroliga."],
    "Privates Journal": ["Private journal", "Личный журнал", "Diario privado"],
    "Startkapital offen": ["Starting balance unspecified", "Начальный баланс не указан", "Saldo inicial sin especificar"],
    "Originalquote": ["Original odds", "Исходный коэффициент", "Cuota original"],
    "Tip-off laut Post": ["Tip-off as posted", "Начало по публикации", "Inicio según el mensaje"],
    "Kommentar": ["Comment", "Комментарий", "Comentario"],
    "PaperLabHQ – Privates Journal": ["PaperLabHQ – Private journal", "PaperLabHQ – Личный журнал", "PaperLabHQ – Diario privado"],
    "Privates Journal für NBA und EuroLeague mit Ergebnissen und Auswertungen.": ["Private NBA and EuroLeague journal with results and analysis.", "Личный журнал НБА и Евролиги с результатами и аналитикой.", "Diario privado de NBA y Euroliga con resultados y análisis."],
    "PaperLab · Privates Wettjournal": ["PaperLab · Private betting journal", "PaperLab · Личный журнал ставок", "PaperLab · Diario privado de apuestas"],
    "Privater Zugriff": ["Private access", "Закрытый доступ", "Acceso privado"],
    "Seit über 10 Jahren im Sportwetten-Geschäft aktiv, spezialisiert auf Spielerwetten in NBA und EuroLeague. Gewinne und Verluste werden im Journal erfasst.": ["Over 10 years in sports betting, specialising in NBA and EuroLeague player props. The journal tracks wins and losses.", "Более 10 лет в спортивных ставках, специализация — ставки на игроков НБА и Евролиги. Журнал учитывает выигрыши и проигрыши.", "Más de 10 años en apuestas deportivas, con especialización en jugadores de la NBA y la Euroliga. El diario registra las apuestas ganadas y perdidas."],
    "Monat": ["Month", "Месяц", "Mes"],
    "Alle Monate": ["All months", "Все месяцы", "Todos los meses"],
    "Alle Märkte": ["All markets", "Все рынки", "Todos los mercados"],
    "Alle Status": ["All statuses", "Все статусы", "Todos los estados"],
    "Filter zurücksetzen": ["Reset filters", "Сбросить фильтры", "Restablecer filtros"],
    "Auszahlung abzüglich Einsatz": ["Payout minus stake", "Выплата за вычетом ставки", "Pago menos importe apostado"],
    "Nettoprofit ÷ gewerteter Einsatz × 100": ["Net profit ÷ graded stake × 100", "Чистая прибыль ÷ сумма сыгравших ставок × 100", "Beneficio neto ÷ importe de las apuestas válidas × 100"],
    "Gewerteter Einsatz": ["Graded stake", "Сумма сыгравших ставок", "Importe de apuestas válidas"],
    "Einsätze gewonnener und verlorener Tipps": ["Stakes from wins and losses", "Сумма выигравших и проигравших ставок", "Importe de apuestas ganadas y perdidas"],
    "{0} Spieltag": ["{0} game day", "Игровой день: {0}", "{0} jornada"],
    "{0} Spieltage": ["{0} game days", "Игровых дней: {0}", "{0} jornadas"],
    "{0} Tipps · {1} · {2} Siege · {3} Niederlagen · {4} Void · {5} offen": ["{0} picks · {1} · {2} wins · {3} losses · {4} void · {5} open", "Ставки: {0} · {1} · победы: {2} · поражения: {3} · возвраты: {4} · открытые: {5}", "{0} pronósticos · {1} · {2} ganados · {3} perdidos · {4} nulos · {5} abiertos"],
    "Keine Tipps für diese Auswahl.": ["No picks match these filters.", "Нет ставок по выбранным фильтрам.", "No hay pronósticos para estos filtros."],
    "Profit nach Spieltag": ["Profit by game day", "Прибыль по игровым дням", "Beneficio por jornada"],
    "Öffne einen Spieltag für die zugehörigen Tipps.": ["Open a game day to see its picks.", "Откройте игровой день, чтобы увидеть ставки.", "Abre una jornada para ver sus pronósticos."],
    "Kumuliert": ["Cumulative", "Накоплено", "Acumulado"],
    "Für {0} offene Tipps liegen nur Tageszahlen vor.": ["Only daily totals are available for {0} open picks.", "Для {0} открытых ставок доступны только дневные итоги.", "Solo hay totales diarios para {0} pronósticos abiertos."],
    "Siege": ["Wins", "Победы", "Aciertos"],
    "Gratis-Tipps": ["Free Picks", "Бесплатные прогнозы", "Pronósticos gratis"],
"Dein Analyst": ["Your analyst", "Ваш аналитик", "Tu analista"],
"Seit über 10 Jahren im Sportwetten-Geschäft aktiv, spezialisiert auf Spielerwetten in NBA und EuroLeague. Jeder Tipp wird öffentlich dokumentiert, Gewinne wie Verluste.": [
  "Active in sports betting for over 10 years, specialised in NBA and EuroLeague player props. Every pick is logged publicly, wins and losses.",
  "Более 10 лет в спортивных ставках, специализация — ставки на игроков NBA и Евролиги. Каждый прогноз публикуется открыто: и выигрышные, и проигрышные.",
  "Más de 10 años en las apuestas deportivas, especializado en apuestas a jugadores de la NBA y la Euroliga. Cada pick se registra públicamente, ganados y perdidos."
],
"10+ Jahre Erfahrung": ["10+ years of experience", "Более 10 лет опыта", "Más de 10 años de experiencia"],
"NBA × EuroLeague": ["NBA × EuroLeague", "NBA × Евролига", "NBA × Euroliga"],
"Jeder Tipp dokumentiert": ["Every pick logged", "Каждый прогноз задокументирован", "Cada pick registrado"],
"Papierjournal mit simulierten Einsätzen": ["Paper journal, simulated stakes", "Бумажный журнал, виртуальные ставки", "Diario en papel, apuestas simuladas"],
"Kostenlosen Kanal beitreten": ["Join free channel", "Вступить в бесплатный канал", "Unirse al canal gratuito"],
"VIP-Zugang anfragen": ["Get VIP access", "Получить VIP-доступ", "Pedir acceso VIP"],
"Letzte Ergebnisse": ["Latest results", "Последние результаты", "Últimos resultados"],
"Letzte 10 Tipps": ["Last 10 picks", "Последние 10 прогнозов", "Últimos 10 picks"],
"Öffentliche Leseansicht": ["Public · read-only", "Публичный просмотр", "Vista pública"],
    "Netto Monat": ["Monthly net", "Итог за месяц", "Balance del mes"],
    "Grüne Tage": ["Green days", "Плюсовые дни", "Días en positivo"],
    "Bester Tag": ["Best day", "Лучший день", "Mejor día"],
    "Längste Serie": ["Longest streak", "Лучшая серия", "Racha más larga"],
    "{0} von {1}": ["{0} of {1}", "{0} из {1}", "{0} de {1}"],
    "{0} grüner Tag": ["{0} green day", "{0} плюсовой день", "{0} día en positivo"],
    "{0} grüne Tage": ["{0} green days", "Плюсовых дней: {0}", "{0} días en positivo"],
    "Tagesbilanz im Monatsverlauf": ["Daily net across the month", "Итоги по дням месяца", "Balance diario del mes"],
    "LIVE": ["LIVE", "LIVE", "EN JUEGO"],
    "ab {0}": ["from {0}", "с {0}", "desde las {0}"],
    "{0} im Spiel": ["{0} at stake", "{0} в игре", "{0} en juego"],
    "{0} offen · {1} im Spiel": ["{0} open · {1} at stake", "Открыто: {0} · {1} в игре", "{0} abiertas · {1} en juego"],
    "Im Spiel": ["At stake", "В игре", "En juego"],
    "Möglicher Gewinn": ["Potential profit", "Возможная прибыль", "Beneficio posible"],
    "Treffer": ["Wins", "Выигрыши", "Aciertos"],
    "Tages-ROI": ["Daily ROI", "ROI за день", "ROI del día"],
    "Tipps vom {0}": ["Picks from {0}", "Прогнозы на {0}", "Pronósticos del {0}"],
    "Tipps vom {0} · Spiele in der Nacht zum {1}": ["Picks from {0} · Games overnight into {1}", "Прогнозы на {0} · Матчи в ночь на {1}", "Pronósticos del {0} · Partidos en la madrugada del {1}"],
    "Tipps vom {0} · Spiele am {1}": ["Picks from {0} · Games on {1}", "Прогнозы на {0} · Матчи {1}", "Pronósticos del {0} · Partidos el {1}"],
    "{0} · noch keine Spieltage": ["{0} · no game days yet", "{0} · игровых дней пока нет", "{0} · aún sin jornadas"],
    "{0} Woche eingeklappt": ["{0} week collapsed", "Скрыта {0} неделя", "{0} semana plegada"],
    "{0} Wochen eingeklappt": ["{0} weeks collapsed", "Скрыто недель: {0}", "{0} semanas plegadas"],
    "Tagesansicht schließen": ["Close day details", "Закрыть сведения за день", "Cerrar detalles del día"],
    "In den Summen ist ein bedingter Tipp enthalten.": ["Totals include one conditional pick.", "Итоги включают один условный прогноз.", "Los totales incluyen un pronóstico condicionado."],
    "In den Summen sind {0} bedingte Tipps enthalten.": ["Totals include {0} conditional picks.", "Условных прогнозов в итогах: {0}.", "Los totales incluyen {0} pronósticos condicionados."],
    "Ein offener VIP-Tipp erscheint nach der Abrechnung.": ["One open VIP pick will appear after settlement.", "Открытый VIP-прогноз появится после расчёта.", "Un pronóstico VIP abierto aparecerá tras liquidarse."],
    "{0} offene VIP-Tipps erscheinen nach der Abrechnung.": ["{0} open VIP picks will appear after settlement.", "Открытые VIP-прогнозы ({0}) появятся после расчёта.", "Los {0} pronósticos VIP abiertos aparecerán tras liquidarse."],
    "Pkt": ["Pts", "Очк", "Pts"],
    "Reb": ["Reb", "Подб", "Reb"],
    "Ast": ["Ast", "Перед", "Asi"],
    "3PM": ["3PM", "3П", "3PM"],
    "Blk": ["Blk", "Блк", "Tap"],
    "Stl": ["Stl", "Пер", "Rob"],
    "Linie": ["Line","Линия","Línea"],
    "{0} über dem Ziel": ["{0} above target","на {0} выше цели","{0} por encima del objetivo"],
    "{0} gefehlt": ["{0} short","не хватило {0}","faltó {0}"],
    "PaperLab – Öffentliches Wettjournal für NBA und EuroLeague": [
      "PaperLab – NBA × EuroLeague Betting Journal",
      "PaperLab – журнал ставок на НБА и Евролигу",
      "PaperLab – Diario de apuestas NBA × Euroliga"
    ],
    "Öffentliches Wettjournal für NBA und EuroLeague mit Statistiken, Verlauf und Nachanalysen.": [
      "Public NBA and EuroLeague betting journal with stats, results and post-game analysis.",
      "Публичный журнал ставок на НБА и Евролигу со статистикой, результатами и разборами.",
      "Diario público de apuestas de la NBA y la Euroliga con estadísticas, resultados y análisis."
    ],
    "Sprache": [
      "Language",
      "Язык",
      "Idioma"
    ],
    "SPORTS ANALYTICS": [
      "SPORTS ANALYTICS",
      "СПОРТИВНАЯ АНАЛИТИКА",
      "ANÁLISIS DEPORTIVO"
    ],
    "WORKSPACE": [
      "WORKSPACE",
      "РАЗДЕЛЫ",
      "SECCIONES"
    ],
    "Übersicht": [
      "Overview",
      "Обзор",
      "Resumen"
    ],
    "Alle Wetten": [
      "All bets",
      "Все ставки",
      "Todas las apuestas"
    ],
    "Statistiken": [
      "Stats",
      "Статистика",
      "Estadísticas"
    ],
    "Kalender": [
      "Calendar",
      "Календарь",
      "Calendario"
    ],
    "Nachanalysen": [
      "Post-game reviews",
      "Разборы матчей",
      "Análisis posteriores"
    ],
    "WETTJOURNAL": [
      "BETTING JOURNAL",
      "ЖУРНАЛ СТАВОК",
      "DIARIO DE APUESTAS"
    ],
    "Ergebnisse nach Liga, Markt und Anbieter.": [
      "Results by league, market and bookmaker.",
      "Результаты по лигам, рынкам и букмекерам.",
      "Resultados por liga, mercado y casa de apuestas."
    ],
    "Spielerwetten": [
      "Player props",
      "Ставки на игроков",
      "Apuestas a jugadores"
    ],
    "Journal": [
      "Journal",
      "Журнал",
      "Diario"
    ],
    "Spielerwetten, Ergebnisse und Analysen": [
      "Player props, results and analysis",
      "Ставки на игроков, результаты и разборы",
      "Apuestas a jugadores, resultados y análisis"
    ],
    "🔒 Öffentliche Leseansicht": [
      "🔒 Public · read-only",
      "🔒 Публичный просмотр",
      "🔒 Vista pública"
    ],
    "Daten werden geladen": [
      "Loading data",
      "Загрузка данных",
      "Cargando datos"
    ],
    "Profit-Verlauf": [
      "Profit history",
      "Динамика прибыли",
      "Evolución del beneficio"
    ],
    "· interaktiv": [
      "· interactive",
      "· интерактивный график",
      "· interactivo"
    ],
    "Fahre mit der Maus über die Kurve – jeder Punkt zeigt Datum, Gewinn und Bankroll.": [
      "Hover over the chart to see the date, profit and bankroll at each point.",
      "Наведите курсор на график, чтобы увидеть дату, прибыль и банкролл.",
      "Pasa el cursor por el gráfico para ver la fecha, el beneficio y el saldo."
    ],
    "Profit": [
      "Profit",
      "Прибыль",
      "Beneficio"
    ],
    "Bankroll": [
      "Bankroll",
      "Банкролл",
      "Saldo"
    ],
    "Pro Wette": [
      "Per bet",
      "По ставкам",
      "Por apuesta"
    ],
    "Pro Tag": [
      "Per day",
      "По дням",
      "Por día"
    ],
    "Interaktiver Verlauf der Nettobilanz": [
      "Interactive net profit chart",
      "Интерактивный график чистой прибыли",
      "Gráfico interactivo de beneficio neto"
    ],
    "● Die Kurve zeigt die Nettobilanz der abgerechneten Tipps.": [
      "● The chart tracks the net result of settled bets.",
      "● График показывает чистый результат рассчитанных ставок.",
      "● El gráfico muestra el resultado neto de las apuestas liquidadas."
    ],
    "Spieltag im Überblick": [
      "Game day at a glance",
      "Обзор игрового дня",
      "Resumen de la jornada"
    ],
    "📘 Wetthistorie": [
      "📘 Bet history",
      "📘 История ставок",
      "📘 Historial de apuestas"
    ],
    "Spieler, Markt, Bookie ...": [
      "Player, market, bookmaker …",
      "Игрок, рынок, букмекер…",
      "Jugador, mercado, casa de apuestas…"
    ],
    "Wetten suchen": [
      "Search bets",
      "Поиск ставок",
      "Buscar apuestas"
    ],
    "Nach Status filtern": [
      "Filter by status",
      "Фильтр по статусу",
      "Filtrar por estado"
    ],
    "Nach Sport filtern": [
      "Filter by league",
      "Фильтр по лиге",
      "Filtrar por liga"
    ],
    "Alle Ergebnisse": [
      "All results",
      "Все результаты",
      "Todos los resultados"
    ],
    "Offen": [
      "Open",
      "Открыта",
      "Pendiente"
    ],
    "Gewonnen": [
      "Won",
      "Выигрыш",
      "Ganada"
    ],
    "Verloren": [
      "Lost",
      "Проигрыш",
      "Perdida"
    ],
    "Void": [
      "Void",
      "Возврат",
      "Anulada"
    ],
    "Alle Ligen": [
      "All leagues",
      "Все лиги",
      "Todas las ligas"
    ],
    "Alle Tipps": [
      "All picks",
      "Все ставки",
      "Todas las apuestas"
    ],
    "Markt, Quote und Ergebnis je Tipp.": [
      "Market, odds and result for each pick.",
      "Рынок, коэффициент и результат каждой ставки.",
      "Mercado, cuota y resultado de cada apuesta."
    ],
    "🔒 Nur lesen": [
      "🔒 Read-only",
      "🔒 Только просмотр",
      "🔒 Solo lectura"
    ],
    "Datum": [
      "Date",
      "Дата",
      "Fecha"
    ],
    "Spieler": [
      "Player",
      "Игрок",
      "Jugador"
    ],
    "Spiel": [
      "Game",
      "Матч",
      "Partido"
    ],
    "Markt": [
      "Market",
      "Рынок",
      "Mercado"
    ],
    "Bookie": [
      "Bookmaker",
      "Букмекер",
      "Casa de apuestas"
    ],
    "Buchmacher": [
      "Bookmaker",
      "Букмекер",
      "Casa de apuestas"
    ],
    "Quote": [
      "Odds",
      "Коэффициент",
      "Cuota"
    ],
    "Einsatz": [
      "Stake",
      "Ставка",
      "Importe"
    ],
    "Status": [
      "Status",
      "Статус",
      "Estado"
    ],
    "Netto": [
      "Net",
      "Итог",
      "Neto"
    ],
    "Performance & Analysen": [
      "Performance & analysis",
      "Результаты и аналитика",
      "Rendimiento y análisis"
    ],
    "Nur entschiedene Wetten fließen in die Gewinnrate ein": [
      "Win rate counts wins and losses only",
      "В проценте побед учитываются выигрыши и проигрыши",
      "La tasa de acierto solo incluye apuestas ganadas y perdidas"
    ],
    "Ergebnisse nach Liga": [
      "Results by league",
      "Результаты по лигам",
      "Resultados por liga"
    ],
    "Ergebnisse nach Markt": [
      "Results by market",
      "Результаты по рынкам",
      "Resultados por mercado"
    ],
    "Tagesabrechnungen": [
      "Daily results",
      "Итоги по дням",
      "Resultados diarios"
    ],
    "Trefferquote und Rendite berücksichtigen entschiedene Tipps. Die Bilanz basiert auf den hinterlegten Quoten und Einsätzen.": [
      "Win rate and ROI count wins and losses. The balance uses the recorded odds and stakes.",
      "Процент побед и доходность учитывают выигрыши и проигрыши. Баланс рассчитан по указанным коэффициентам и суммам ставок.",
      "La tasa de acierto y el ROI incluyen las apuestas ganadas y perdidas. El saldo se calcula con las cuotas y los importes registrados."
    ],
    "Spielkalender": [
      "Game calendar",
      "Календарь матчей",
      "Calendario de partidos"
    ],
    "Wähle einen Spieltag, um seine Tipps zu sehen.": [
      "Select a game day to see its picks.",
      "Выберите игровой день, чтобы посмотреть ставки.",
      "Selecciona una jornada para ver sus apuestas."
    ],
    "Nachanalysen & Prognosen": [
      "Post-game reviews & previews",
      "Разборы матчей и прогнозы",
      "Análisis posteriores y pronósticos"
    ],
    "Bei älteren Einträgen wurden fehlende Prognosen aus dem dokumentierten Spielkontext rekonstruiert.": [
      "Some older previews were reconstructed from the recorded pregame context.",
      "Часть ранних прогнозов восстановлена по зафиксированному предматчевому контексту.",
      "Algunos pronósticos antiguos se reconstruyeron a partir del contexto previo registrado."
    ],
    "Analyse-Center": [
      "Analysis centre",
      "Центр аналитики",
      "Centro de análisis"
    ],
    "Spielerbild, Quote, Einsatz und Textbegründung auf einen Blick": [
      "Player photo, odds, stake and rationale at a glance",
      "Фото игрока, коэффициент, сумма и обоснование ставки",
      "Foto, cuota, importe y razonamiento de cada apuesta"
    ],
    "PaperLab · Öffentliches Wettjournal": [
      "PaperLab · Public betting journal",
      "PaperLab · Публичный журнал ставок",
      "PaperLab · Diario público de apuestas"
    ],
    "Bilanz nach hinterlegten Quoten und Einsätzen": [
      "Balance based on recorded odds and stakes",
      "Баланс по указанным коэффициентам и суммам",
      "Saldo según las cuotas y los importes registrados"
    ],
    "Prognose": [
      "Preview",
      "Прогноз",
      "Pronóstico"
    ],
    "Nachanalyse": [
      "Post-game review",
      "Разбор матча",
      "Análisis posterior"
    ],
    "Analyse folgt.": [
      "Analysis pending.",
      "Анализ появится позже.",
      "Análisis pendiente."
    ],
    "Original auf Deutsch": [
      "Original in German",
      "Оригинал на немецком",
      "Original en alemán"
    ],
    "Start": [
      "Start",
      "Старт",
      "Inicio"
    ],
    "Startkapital": [
      "Starting bankroll",
      "Начальный банкролл",
      "Saldo inicial"
    ],
    "{0} abgerechnete Tipps": [
      "Settled bets: {0}",
      "Рассчитано ставок: {0}",
      "Apuestas liquidadas: {0}"
    ],
    "Nettobilanz": [
      "Net profit",
      "Чистая прибыль",
      "Beneficio neto"
    ],
    "Aktuelle Bankroll": [
      "Current bankroll",
      "Текущий банкролл",
      "Saldo actual"
    ],
    "bei diesem Tipp": [
      "on this bet",
      "по ставке",
      "en esta apuesta"
    ],
    "an diesem Spieltag": [
      "on this day",
      "за игровой день",
      "en esta jornada"
    ],
    "Ausgangswert": [
      "starting value",
      "начальное значение",
      "valor inicial"
    ],
    "Seit Start · {0} Tipps": [
      "Since start · Picks: {0}",
      "С начала · Ставок: {0}",
      "Desde el inicio · Apuestas: {0}"
    ],
    "Journal-Bankroll": [
      "Journal bankroll",
      "Банкролл журнала",
      "Saldo del diario"
    ],
    "Start {0} · frei {1}": [
      "Starting {0} · Available {1}",
      "На старте {0} · Доступно {1}",
      "Inicial {0} · Disponible {1}"
    ],
    "ROI auf Einsätze": [
      "Return on stakes",
      "Доходность ставок",
      "Retorno sobre el importe apostado"
    ],
    "{0} abgerechnete Einsätze": [
      "{0} in settled stakes",
      "{0} в рассчитанных ставках",
      "{0} en apuestas liquidadas"
    ],
    "Trefferquote": [
      "Win rate",
      "Процент побед",
      "Tasa de acierto"
    ],
    "{0} Siege · {1} Niederlagen · {2} Void · {3} offen": [
      "Won: {0} · Lost: {1} · Void: {2} · Open: {3}",
      "Выиграно: {0} · Проиграно: {1} · Возврат: {2} · Открыто: {3}",
      "Ganadas: {0} · Perdidas: {1} · Anuladas: {2} · Pendientes: {3}"
    ],
    "Letzter Spieltag mit Ergebnissen": [
      "Latest game day with results",
      "Последний игровой день с результатами",
      "Última jornada con resultados"
    ],
    "Noch keine Ergebnisse": [
      "No results yet",
      "Пока нет результатов",
      "Aún no hay resultados"
    ],
    "{0} offene Tipps": [
      "Open bets: {0}",
      "Открытые ставки: {0}",
      "Apuestas pendientes: {0}"
    ],
    "Gesamt-Wetten": [
      "Total bets",
      "Всего ставок",
      "Total de apuestas"
    ],
    "{0} abgerechnet · {1} offen": [
      "Settled: {0} · Open: {1}",
      "Рассчитано: {0} · Открыто: {1}",
      "Liquidadas: {0} · Pendientes: {1}"
    ],
    "Nettoprofit": [
      "Net profit",
      "Чистая прибыль",
      "Beneficio neto"
    ],
    "Nach hinterlegten Quoten und Einsätzen": [
      "Based on recorded odds and stakes",
      "По указанным коэффициентам и суммам",
      "Según las cuotas y los importes registrados"
    ],
    "Offene Einsätze": [
      "Open stakes",
      "Сумма открытых ставок",
      "Importe pendiente"
    ],
    "{0} Tipps gebunden": [
      "Stakes in open bets: {0}",
      "Средства в открытых ставках: {0}",
      "Apuestas con importe pendiente: {0}"
    ],
    "Frei verfügbar": [
      "Available",
      "Доступно",
      "Disponible"
    ],
    "Bankroll abzüglich offener Einsätze": [
      "Bankroll minus open stakes",
      "Банкролл за вычетом открытых ставок",
      "Saldo menos los importes pendientes"
    ],
    "{0} offen": [
      "Open: {0}",
      "Открыто: {0}",
      "Pendientes: {0}"
    ],
    "{0} Void": [
      "Void: {0}",
      "Возврат: {0}",
      "Anuladas: {0}"
    ],
    "{0} Treffer": [
      "Wins: {0}",
      "Выиграно: {0}",
      "Aciertos: {0}"
    ],
    "Punkte": [
      "Points",
      "Очки",
      "Puntos"
    ],
    "Rebounds": [
      "Rebounds",
      "Подборы",
      "Rebotes"
    ],
    "Assists": [
      "Assists",
      "Передачи",
      "Asistencias"
    ],
    "Dreier": [
      "Three-pointers",
      "Трёхочковые",
      "Triples"
    ],
    "Blocks": [
      "Blocks",
      "Блок-шоты",
      "Tapones"
    ],
    "Steals": [
      "Steals",
      "Перехваты",
      "Robos"
    ],
    "Over": [
      "Over",
      "Больше",
      "Más de"
    ],
    "Under": [
      "Under",
      "Меньше",
      "Menos de"
    ],
    "Details zu {0} öffnen": [
      "Open details for {0}",
      "Открыть детали ставки: {0}",
      "Ver detalles de {0}"
    ],
    "Ist": [
      "Actual",
      "Факт",
      "Resultado"
    ],
    "mind.": [
      "at least",
      "не менее",
      "al menos"
    ],
    "Auszahlung": [
      "Payout",
      "Выплата",
      "Pago"
    ],
    "Wettdetails": [
      "Bet details",
      "Детали ставки",
      "Detalles de la apuesta"
    ],
    "Mögliche Auszahlung": [
      "Potential payout",
      "Возможная выплата",
      "Pago potencial"
    ],
    "Abgerechnet": [
      "Settled",
      "Рассчитано",
      "Liquidada"
    ],
    "({0} von {1})": [
      "({0} of {1})",
      "({0} из {1})",
      "({0} de {1})"
    ],
    "Spieltage": [
      "Game days",
      "Игровые дни",
      "Jornadas"
    ],
    "{0} Tipps": [
      "Picks: {0}",
      "Ставок: {0}",
      "Apuestas: {0}"
    ],
    "Ein-/ausklappen": [
      "Expand or collapse",
      "Развернуть или свернуть",
      "Expandir o contraer"
    ],
    "Keine Treffer für diese Filter. Passe die Suche an.": [
      "No bets match these filters. Adjust your search.",
      "Нет ставок по этим фильтрам. Измените условия поиска.",
      "Ninguna apuesta coincide con los filtros. Ajusta la búsqueda."
    ],
    "Sonstiges": [
      "Other",
      "Прочее",
      "Otros"
    ],
    "Noch keine Spieltage eingetragen.": [
      "No game days recorded yet.",
      "Игровых дней пока нет.",
      "Aún no hay jornadas registradas."
    ],
    "Keine Tipps für diesen Tag eingetragen.": [
      "No picks recorded for this day.",
      "На этот день ставки не записаны.",
      "No hay apuestas registradas para esta jornada."
    ],
    "{0} abgerechnet": [
      "Settled: {0}",
      "Рассчитано: {0}",
      "Liquidadas: {0}"
    ],
    "Pot. Profit": [
      "Potential profit",
      "Возможная прибыль",
      "Beneficio potencial"
    ],
    "Aktualisiert": [
      "Updated",
      "Обновлено",
      "Actualizado"
    ],
    "Letzter Wetttag": [
      "Latest betting day",
      "Последний день ставок",
      "Última jornada registrada"
    ],
    "⚠ Offline-Vorschau (eingebetteter Stand)": [
      "⚠ Offline · saved snapshot",
      "⚠ Офлайн · сохранённая версия",
      "⚠ Sin conexión · versión guardada"
    ],
    "Tagesprofit": [
      "Daily profit",
      "Прибыль за день",
      "Beneficio diario"
    ],
    "Clean Sheet": [
      "Clean sheet",
      "Без проигрышей",
      "Pleno"
    ],
    "Starker Tag": [
      "High profit",
      "Высокая прибыль",
      "Beneficio alto"
    ],
    "So liest du das Journal": [
      "How to read the journal",
      "Как читать журнал",
      "Cómo leer el diario"
    ],
    "Tipps und Einsätze": [
      "Picks and stakes",
      "Ставки и суммы",
      "Pronósticos e importes"
    ],
    "Ein Tipp erfasst einen Markt und eine Quote. Der angezeigte Einsatz ist die Grundlage der Gewinn- und Verlustrechnung. Bei Void wird der Einsatz vollständig zurückgerechnet.": [
      "Each pick records a market and odds. The listed stake is used to calculate profit or loss. A void returns the full stake to the balance.",
      "В каждой записи указаны рынок и коэффициент. Сумма ставки используется для расчёта прибыли или убытка. При возврате вся сумма возвращается в баланс.",
      "Cada pronóstico registra un mercado y una cuota. El importe indicado sirve para calcular la ganancia o pérdida. Una apuesta anulada devuelve el importe completo al saldo."
    ],
    "ROI und verfügbares Guthaben": [
      "ROI and available balance",
      "Доходность и доступный баланс",
      "ROI y saldo disponible"
    ],
    "Der ROI teilt den Nettogewinn durch die Einsätze gewonnener und verlorener Tipps.": [
      "ROI is net profit divided by stakes on wins and losses.",
      "Доходность — это чистая прибыль, делённая на сумму выигранных и проигранных ставок.",
      "El ROI es el beneficio neto dividido por el importe de las apuestas ganadas y perdidas."
    ],
    "P+R+A steht für Punkte, Rebounds und Assists zusammen.": [
      "P+R+A means points, rebounds and assists combined.",
      "P+R+A — сумма очков, подборов и передач.",
      "P+R+A es la suma de puntos, rebotes y asistencias."
    ],
    "Kalendermarkierungen": [
      "Calendar badges",
      "Отметки календаря",
      "Distintivos del calendario"
    ],
    "Ein Clean Sheet bedeutet, dass alle gewerteten Tipps des Tages gewonnen sind. Ein starker Tag endet mit mindestens {0} Nettogewinn. Beide Markierungen erscheinen nach der Abrechnung aller Tipps.": [
      "A clean sheet means every decided pick that day won. A high-profit day finishes at {0} net profit or more. Both badges appear once all picks are settled.",
      "День без проигрышей означает, что все ставки с определённым исходом выиграли. День с высокой прибылью заканчивается чистой прибылью от {0}. Обе отметки появляются после расчёта всех ставок.",
      "Un pleno significa que se ganaron todas las apuestas decididas del día. Un día de beneficio alto termina con un beneficio neto de al menos {0}. Ambos distintivos aparecen cuando se liquidan todas las apuestas."
    ],
    "{0} gewertete Tipps an {1} Spieltagen · Die Werte zeigen den bisherigen Verlauf.": [
      "Sample: {0} decided picks across {1} game days · Figures reflect results to date.",
      "Выборка: {0} ставок с исходом за {1} игровых дней · Показаны результаты на текущую дату.",
      "Muestra: {0} apuestas decididas en {1} jornadas · Las cifras reflejan los resultados hasta hoy."
    ],
    "Tippe auf die Kurve oder fahre mit der Maus darüber.": [
      "Tap the chart or hover over it for details.",
      "Нажмите на график или наведите курсор для подробностей.",
      "Toca el gráfico o pasa el cursor para ver los detalles."
    ],
    "Gestrichelte Linie = Gewinnschwelle": [
      "Dashed line = break-even",
      "Пунктир = точка безубыточности",
      "Línea discontinua = punto de equilibrio"
    ],
    "Ergebnis ausstehend": [
      "Awaiting result",
      "Ожидается результат",
      "Resultado pendiente"
    ],
    "18+ · Keine Wettberatung": [
      "18+ · No betting advice",
      "18+ · Без рекомендаций по ставкам",
      "18+ · Sin asesoramiento sobre apuestas"
    ],
    "Hilfe bei Glücksspielproblemen (Deutschland)": [
      "Gambling support (Germany)",
      "Помощь при проблемах с азартными играми (Германия)",
      "Ayuda con problemas de juego (Alemania)"
    ],
    "Tipps": [
      "Bets",
      "Ставки",
      "Apuestas"
    ],
    "Statistik": [
      "Stats",
      "Стат.",
      "Estad."
    ],
    "Analysen": [
      "Reviews",
      "Разборы",
      "Análisis"
    ],
    "Letzte Tipps": [
      "Recent picks",
      "Последние ставки",
      "Últimos pronósticos"
    ],
    "Alle Wetten ansehen": [
      "View all bets",
      "Все ставки",
      "Ver todas las apuestas"
    ],
    "Sortieren": [
      "Sort",
      "Сортировка",
      "Ordenar"
    ],
    "Neueste zuerst": [
      "Newest first",
      "Сначала новые",
      "Más recientes primero"
    ],
    "Älteste zuerst": [
      "Oldest first",
      "Сначала старые",
      "Más antiguas primero"
    ],
    "Höchste Quote zuerst": [
      "Highest odds first",
      "Сначала высокие коэффициенты",
      "Cuotas más altas primero"
    ],
    "Niedrigste Quote zuerst": [
      "Lowest odds first",
      "Сначала низкие коэффициенты",
      "Cuotas más bajas primero"
    ],
    "Höchster Nettogewinn zuerst": [
      "Highest net profit first",
      "Сначала наибольшая прибыль",
      "Mayor beneficio neto primero"
    ],
    "Gesamteinsatz": [
      "Total stake",
      "Общая сумма ставок",
      "Importe total"
    ],
    "Abgerechneter Nettogewinn": [
      "Settled net profit",
      "Чистая прибыль по рассчитанным ставкам",
      "Beneficio neto liquidado"
    ],
    "{0} abgerechnet, davon {1} Void · {2} offen": [
      "Settled: {0} ({1} void) · Open: {2}",
      "Рассчитано: {0} (возвратов: {1}) · Открыто: {2}",
      "Liquidadas: {0} ({1} anuladas) · Pendientes: {2}"
    ],
    "Kleine Stichprobe": [
      "Small sample",
      "Малая выборка",
      "Muestra pequeña"
    ],
    "Neueste Prognosen": [
      "Latest previews",
      "Последние прогнозы",
      "Últimos pronósticos"
    ],
    "Wurfquote": [
      "Shooting efficiency",
      "Точность бросков",
      "Acierto en el tiro"
    ],
    "Weniger Dreier-Versuche": [
      "Fewer three-point attempts",
      "Меньше трёхочковых попыток",
      "Menos intentos de triple"
    ],
    "Geringe Punkteausbeute": [
      "Low scoring output",
      "Низкая результативность",
      "Baja anotación"
    ],
    "Schwankende Blockzahlen": [
      "Block volatility",
      "Разброс по блок-шотам",
      "Variación de tapones"
    ],
    "Mitspieler zurück": [
      "Teammate returned",
      "Возвращение партнёра",
      "Regreso de un compañero"
    ],
    "Deutliche Niederlage": [
      "Lopsided loss",
      "Крупное поражение",
      "Derrota abultada"
    ],
    "Rotation unklar": [
      "Rotation impact unclear",
      "Влияние ротации неясно",
      "Efecto de la rotación incierto"
    ],
    "Original vor Anpfiff online · {0}": [
      "Original online before tip-off · {0}",
      "Оригинал опубликован до начала матча · {0}",
      "Original publicado antes del inicio · {0}"
    ],
    "Vormonat": [
      "Previous month",
      "Предыдущий месяц",
      "Mes anterior"
    ],
    "Nächster Monat": [
      "Next month",
      "Следующий месяц",
      "Mes siguiente"
    ],
    "Woche": [
      "Week",
      "Неделя",
      "Semana"
    ],
    "Monatsbilanz": [
      "Monthly net profit",
      "Чистая прибыль за месяц",
      "Beneficio neto mensual"
    ],
    "Keine Tipps in diesem Monat.": [
      "No picks in this month.",
      "В этом месяце нет ставок.",
      "No hay apuestas en este mes."
    ],
    "NBA × EuroLeague Wettjournal": [
      "NBA × EuroLeague Journal",
      "Журнал НБА × Евролига",
      "Diario NBA × Euroliga"
    ],
    "PaperLab ist unabhängig von der NBA und der EuroLeague.": [
      "PaperLab is independent of the NBA and EuroLeague.",
      "PaperLab — независимый проект, не связанный с НБА и Евролигой.",
      "PaperLab es independiente de la NBA y la Euroliga."
    ],
    "Spieltage (inkl. offen)": [
      "Game days (incl. open)",
      "Игровые дни (вкл. открытые)",
      "Jornadas (incl. pendientes)"
    ],
    "Gratis-Tipp": [
      "Free pick",
      "Бесплатный прогноз",
      "Pronóstico gratis"
    ],
    "Interesse?": [
      "Interested?",
      "Интересно?",
      "¿Te interesa?"
    ],
    "VIP beitreten": [
      "Join VIP",
      "Вступить в VIP",
      "Únete a VIP"
    ],
    "{0} VIP-Tipps": [
      "{0} VIP picks",
      "VIP-прогнозов: {0}",
      "{0} pronósticos VIP"
    ],
    "1 VIP-Tipp": [
      "1 VIP pick",
      "1 VIP-прогноз",
      "1 pronóstico VIP"
    ],
    "{0} VIP-Tipps auf Telegram freischalten": [
      "Unlock {0} VIP picks on Telegram",
      "Открыть VIP-прогнозы в Telegram ({0})",
      "Desbloquear {0} pronósticos VIP en Telegram"
    ],
    "1 VIP-Tipp auf Telegram freischalten": [
      "Unlock 1 VIP pick on Telegram",
      "Открыть 1 VIP-прогноз в Telegram",
      "Desbloquear 1 pronóstico VIP en Telegram"
    ]
  },
  analyses: {}
};
