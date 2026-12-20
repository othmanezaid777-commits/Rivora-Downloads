/* RIVORA+ — discovery: moods, advanced filters, hide titles, Surprise me, Movie Swipe, collections, release calendar, Wrapped */
(() => {
'use strict';
const RV = window.RV; if (!RV) return;
const { ACC, S } = RV;
const TX = {
  dar: { moodQ: 'شنو المزاج ديالك اليوم؟', surprise: 'فاجئني', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'الجاي قريب', wrapped: 'RIVORA Wrapped', cols: 'المجموعات ديالي', discover: 'اكتشف', filters: 'فلاتر', type: 'النوع', movies: 'أفلام', series: 'مسلسلات', genres: 'الأنواع', exclude: 'حيّد هاد الأنواع', years: 'السنوات', from: 'من', to: 'حتى', runtime: 'المدة القصوى', any: 'أي حاجة', lang: 'اللغة الأصلية', rating: 'التقييم الأدنى', sort: 'الترتيب', sPop: 'الأكثر مشاهدة', sRate: 'الأحسن تقييم', sNew: 'الأحدث', apply: 'طبّق', reset: 'مسح', more: 'زيد', none: 'مالقينا والو، بدّل الفلاتر', hide: 'ماتبيّنش ليا', unhide: 'رجّعو', hidden: 'تحيّد من الاقتراحات', hiddenT: 'اللي مابغيتش نشوف', hiddenNone: 'ماحيّدتي حتى حاجة', another: 'واحد آخر', details: 'التفاصيل', why: 'حسب الذوق ديالك', like: 'عجبني', nope: 'لا', save: 'زيد للقائمة', swipeSub: 'سوايبي: يمين = عجبني ويتزاد للقائمة، يسار = لا', addCol: 'زيد لمجموعة', newCol: 'مجموعة جديدة', colName: 'سمية المجموعة', create: 'صاوب', shared: 'مشتركة مع العائلة', sharedSub: 'كاع البروفايلات ديال الحساب كيشوفوها', empty: 'خاوية', added: 'تزاد', items: '{0} عناوين', del: 'مسح المجموعة', remind: 'فكّرني', reminded: 'غادي نفكرك', remNow: 'خرج اليوم: {0}', epNext: 'حلقة جديدة', inList: 'من القائمة ديالك', upcoming: 'أفلام جاية', wTitle: 'العام ديالك ف RIVORA+', wMin: 'دقيقة تفرجتي فيها', wTitles: 'فيلم وحلقة كملتي', wGenre: 'النوع اللي عجبك كثر', wRank: 'الرتبة ديالك', wList: 'عنوان ف القائمة', wShare: 'بارطاجي', wNext: 'التالي', wDone: 'سالينا', hours: '{0} ساعة', moods: { laugh: 'نضحك', action: 'أكشن', scary: 'نخاف', love: 'رومانسي', family: 'مع العائلة', mystery: 'غموض', scifi: 'خيال علمي', drama: 'قصة مؤثرة', docs: 'وثائقي', classic: 'كلاسيكي' } },
  ar: { moodQ: 'ما مزاجك اليوم؟', surprise: 'فاجئني', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'قريباً', wrapped: 'RIVORA Wrapped', cols: 'مجموعاتي', discover: 'اكتشف', filters: 'عوامل التصفية', type: 'النوع', movies: 'أفلام', series: 'مسلسلات', genres: 'التصنيفات', exclude: 'استبعد هذه التصنيفات', years: 'السنوات', from: 'من', to: 'إلى', runtime: 'المدة القصوى', any: 'أي', lang: 'اللغة الأصلية', rating: 'أدنى تقييم', sort: 'الترتيب', sPop: 'الأكثر شعبية', sRate: 'الأعلى تقييماً', sNew: 'الأحدث', apply: 'تطبيق', reset: 'مسح', more: 'المزيد', none: 'لا نتائج، غيّر عوامل التصفية', hide: 'لا تُظهره لي', unhide: 'إرجاع', hidden: 'تمت إزالته من الاقتراحات', hiddenT: 'ما لا أريد رؤيته', hiddenNone: 'لم تستبعد شيئاً', another: 'واحد آخر', details: 'التفاصيل', why: 'حسب ذوقك', like: 'أعجبني', nope: 'لا', save: 'أضف إلى القائمة', swipeSub: 'اسحب يميناً = أعجبني ويُضاف للقائمة، يساراً = لا', addCol: 'أضف إلى مجموعة', newCol: 'مجموعة جديدة', colName: 'اسم المجموعة', create: 'إنشاء', shared: 'مشتركة مع العائلة', sharedSub: 'تراها كل ملفات الحساب', empty: 'فارغة', added: 'تمت الإضافة', items: '{0} عناوين', del: 'حذف المجموعة', remind: 'ذكّرني', reminded: 'سنذكّرك', remNow: 'صدر اليوم: {0}', epNext: 'حلقة جديدة', inList: 'من قائمتك', upcoming: 'أفلام قادمة', wTitle: 'عامك في RIVORA+', wMin: 'دقيقة مشاهدة', wTitles: 'فيلم وحلقة مكتملة', wGenre: 'تصنيفك المفضل', wRank: 'رتبتك', wList: 'عنوان في القائمة', wShare: 'مشاركة', wNext: 'التالي', wDone: 'انتهى', hours: '{0} ساعة', moods: { laugh: 'أضحك', action: 'أكشن', scary: 'رعب', love: 'رومانسي', family: 'مع العائلة', mystery: 'غموض', scifi: 'خيال علمي', drama: 'قصة مؤثرة', docs: 'وثائقي', classic: 'كلاسيكي' } },
  fr: { moodQ: 'Quelle humeur aujourd’hui ?', surprise: 'Surprends-moi', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'Bientôt', wrapped: 'RIVORA Wrapped', cols: 'Mes collections', discover: 'Découvrir', filters: 'Filtres', type: 'Type', movies: 'Films', series: 'Séries', genres: 'Genres', exclude: 'Exclure ces genres', years: 'Années', from: 'De', to: 'À', runtime: 'Durée max', any: 'Tout', lang: 'Langue originale', rating: 'Note minimum', sort: 'Trier', sPop: 'Populaires', sRate: 'Mieux notés', sNew: 'Récents', apply: 'Appliquer', reset: 'Effacer', more: 'Plus', none: 'Aucun résultat, changez les filtres', hide: 'Ne plus me montrer', unhide: 'Rétablir', hidden: 'Retiré des suggestions', hiddenT: 'Ce que je ne veux pas voir', hiddenNone: 'Rien de masqué', another: 'Un autre', details: 'Détails', why: 'Selon vos goûts', like: "J'aime", nope: 'Non', save: 'Ajouter à ma liste', swipeSub: 'Droite = j’aime (ajouté à la liste), gauche = non', addCol: 'Ajouter à une collection', newCol: 'Nouvelle collection', colName: 'Nom de la collection', create: 'Créer', shared: 'Partagée avec la famille', sharedSub: 'Visible par tous les profils du compte', empty: 'Vide', added: 'Ajouté', items: '{0} titres', del: 'Supprimer la collection', remind: 'Me le rappeler', reminded: 'Rappel activé', remNow: 'Sorti aujourd’hui : {0}', epNext: 'Nouvel épisode', inList: 'De votre liste', upcoming: 'Films à venir', wTitle: 'Votre année sur RIVORA+', wMin: 'minutes regardées', wTitles: 'films et épisodes terminés', wGenre: 'Votre genre préféré', wRank: 'Votre rang', wList: 'titres dans la liste', wShare: 'Partager', wNext: 'Suivant', wDone: 'Terminer', hours: '{0} heures', moods: { laugh: 'Rire', action: 'Action', scary: 'Frissons', love: 'Romance', family: 'En famille', mystery: 'Mystère', scifi: 'Science-fiction', drama: 'Émotion', docs: 'Documentaire', classic: 'Classiques' } },
  en: { moodQ: "What's your mood today?", surprise: 'Surprise me', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'Coming soon', wrapped: 'RIVORA Wrapped', cols: 'My collections', discover: 'Discover', filters: 'Filters', type: 'Type', movies: 'Movies', series: 'Series', genres: 'Genres', exclude: 'Exclude these genres', years: 'Years', from: 'From', to: 'To', runtime: 'Max length', any: 'Any', lang: 'Original language', rating: 'Minimum rating', sort: 'Sort', sPop: 'Most popular', sRate: 'Top rated', sNew: 'Newest', apply: 'Apply', reset: 'Clear', more: 'More', none: 'Nothing found, change the filters', hide: "Don't show me this", unhide: 'Bring back', hidden: 'Removed from suggestions', hiddenT: "Things I don't want to see", hiddenNone: 'Nothing hidden', another: 'Another one', details: 'Details', why: 'Based on your taste', like: 'Like', nope: 'Nope', save: 'Add to list', swipeSub: 'Right = like (added to your list), left = nope', addCol: 'Add to collection', newCol: 'New collection', colName: 'Collection name', create: 'Create', shared: 'Shared with family', sharedSub: 'Every profile on the account sees it', empty: 'Empty', added: 'Added', items: '{0} titles', del: 'Delete collection', remind: 'Remind me', reminded: "We'll remind you", remNow: 'Out today: {0}', epNext: 'New episode', inList: 'From your list', upcoming: 'Upcoming films', wTitle: 'Your year on RIVORA+', wMin: 'minutes watched', wTitles: 'films & episodes finished', wGenre: 'Your top genre', wRank: 'Your rank', wList: 'titles on your list', wShare: 'Share', wNext: 'Next', wDone: 'Done', hours: '{0} hours', moods: { laugh: 'Laugh', action: 'Action', scary: 'Scared', love: 'Romance', family: 'Family night', mystery: 'Mystery', scifi: 'Sci-fi', drama: 'Moving story', docs: 'Documentary', classic: 'Classics' } },
  es: { moodQ: '¿Qué te apetece hoy?', surprise: 'Sorpréndeme', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'Próximamente', wrapped: 'RIVORA Wrapped', cols: 'Mis colecciones', discover: 'Descubrir', filters: 'Filtros', type: 'Tipo', movies: 'Películas', series: 'Series', genres: 'Géneros', exclude: 'Excluir estos géneros', years: 'Años', from: 'Desde', to: 'Hasta', runtime: 'Duración máx.', any: 'Cualquiera', lang: 'Idioma original', rating: 'Nota mínima', sort: 'Ordenar', sPop: 'Populares', sRate: 'Mejor valoradas', sNew: 'Más nuevas', apply: 'Aplicar', reset: 'Borrar', more: 'Más', none: 'Sin resultados, cambia los filtros', hide: 'No mostrarme esto', unhide: 'Recuperar', hidden: 'Quitado de las sugerencias', hiddenT: 'Lo que no quiero ver', hiddenNone: 'Nada oculto', another: 'Otra', details: 'Detalles', why: 'Según tus gustos', like: 'Me gusta', nope: 'No', save: 'Añadir a mi lista', swipeSub: 'Derecha = me gusta (a tu lista), izquierda = no', addCol: 'Añadir a colección', newCol: 'Nueva colección', colName: 'Nombre', create: 'Crear', shared: 'Compartida con la familia', sharedSub: 'La ven todos los perfiles', empty: 'Vacía', added: 'Añadido', items: '{0} títulos', del: 'Borrar colección', remind: 'Recordármelo', reminded: 'Te lo recordaremos', remNow: 'Sale hoy: {0}', epNext: 'Nuevo episodio', inList: 'De tu lista', upcoming: 'Próximos estrenos', wTitle: 'Tu año en RIVORA+', wMin: 'minutos vistos', wTitles: 'películas y episodios terminados', wGenre: 'Tu género favorito', wRank: 'Tu rango', wList: 'títulos en tu lista', wShare: 'Compartir', wNext: 'Siguiente', wDone: 'Listo', hours: '{0} horas', moods: { laugh: 'Reír', action: 'Acción', scary: 'Miedo', love: 'Romance', family: 'En familia', mystery: 'Misterio', scifi: 'Ciencia ficción', drama: 'Emotiva', docs: 'Documental', classic: 'Clásicos' } },
  tr: { moodQ: 'Bugün modun ne?', surprise: 'Şaşırt beni', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'Yakında', wrapped: 'RIVORA Wrapped', cols: 'Koleksiyonlarım', discover: 'Keşfet', filters: 'Filtreler', type: 'Tür', movies: 'Filmler', series: 'Diziler', genres: 'Türler', exclude: 'Bu türleri hariç tut', years: 'Yıllar', from: 'Başlangıç', to: 'Bitiş', runtime: 'En fazla süre', any: 'Hepsi', lang: 'Orijinal dil', rating: 'En düşük puan', sort: 'Sırala', sPop: 'En popüler', sRate: 'En yüksek puan', sNew: 'En yeni', apply: 'Uygula', reset: 'Temizle', more: 'Daha fazla', none: 'Sonuç yok, filtreleri değiştir', hide: 'Bunu bana gösterme', unhide: 'Geri getir', hidden: 'Önerilerden kaldırıldı', hiddenT: 'Görmek istemediklerim', hiddenNone: 'Gizlenen bir şey yok', another: 'Başka', details: 'Ayrıntılar', why: 'Zevkine göre', like: 'Beğen', nope: 'Hayır', save: 'Listeye ekle', swipeSub: 'Sağ = beğen (listene eklenir), sol = hayır', addCol: 'Koleksiyona ekle', newCol: 'Yeni koleksiyon', colName: 'Koleksiyon adı', create: 'Oluştur', shared: 'Aileyle paylaşılan', sharedSub: 'Hesaptaki tüm profiller görür', empty: 'Boş', added: 'Eklendi', items: '{0} yapım', del: 'Koleksiyonu sil', remind: 'Hatırlat', reminded: 'Hatırlatacağız', remNow: 'Bugün çıktı: {0}', epNext: 'Yeni bölüm', inList: 'Listenden', upcoming: 'Yakında gelecek filmler', wTitle: 'RIVORA+’ta yılın', wMin: 'dakika izlendi', wTitles: 'film ve bölüm bitirildi', wGenre: 'En sevdiğin tür', wRank: 'Rütben', wList: 'listendeki yapım', wShare: 'Paylaş', wNext: 'İleri', wDone: 'Bitti', hours: '{0} saat', moods: { laugh: 'Gülmek', action: 'Aksiyon', scary: 'Korku', love: 'Romantik', family: 'Aileyle', mystery: 'Gizem', scifi: 'Bilim kurgu', drama: 'Duygusal', docs: 'Belgesel', classic: 'Klasikler' } },
  de: { moodQ: 'Worauf hast du heute Lust?', surprise: 'Überrasch mich', swipe: 'Movie Swipe', party: 'Watch Party', cal: 'Demnächst', wrapped: 'RIVORA Wrapped', cols: 'Meine Sammlungen', discover: 'Entdecken', filters: 'Filter', type: 'Typ', movies: 'Filme', series: 'Serien', genres: 'Genres', exclude: 'Diese Genres ausschließen', years: 'Jahre', from: 'Von', to: 'Bis', runtime: 'Max. Länge', any: 'Egal', lang: 'Originalsprache', rating: 'Mindestbewertung', sort: 'Sortieren', sPop: 'Beliebteste', sRate: 'Bestbewertet', sNew: 'Neueste', apply: 'Anwenden', reset: 'Löschen', more: 'Mehr', none: 'Nichts gefunden, ändere die Filter', hide: 'Nicht mehr zeigen', unhide: 'Zurückholen', hidden: 'Aus den Vorschlägen entfernt', hiddenT: 'Was ich nicht sehen will', hiddenNone: 'Nichts ausgeblendet', another: 'Noch einer', details: 'Details', why: 'Nach deinem Geschmack', like: 'Mag ich', nope: 'Nein', save: 'Zur Liste', swipeSub: 'Rechts = mag ich (auf die Liste), links = nein', addCol: 'Zur Sammlung', newCol: 'Neue Sammlung', colName: 'Name der Sammlung', create: 'Erstellen', shared: 'Mit der Familie geteilt', sharedSub: 'Alle Profile des Kontos sehen sie', empty: 'Leer', added: 'Hinzugefügt', items: '{0} Titel', del: 'Sammlung löschen', remind: 'Erinnern', reminded: 'Wir erinnern dich', remNow: 'Heute erschienen: {0}', epNext: 'Neue Folge', inList: 'Von deiner Liste', upcoming: 'Kommende Filme', wTitle: 'Dein Jahr auf RIVORA+', wMin: 'Minuten geschaut', wTitles: 'Filme & Folgen beendet', wGenre: 'Dein Lieblingsgenre', wRank: 'Dein Rang', wList: 'Titel auf der Liste', wShare: 'Teilen', wNext: 'Weiter', wDone: 'Fertig', hours: '{0} Stunden', moods: { laugh: 'Lachen', action: 'Action', scary: 'Gruseln', love: 'Romantik', family: 'Familienabend', mystery: 'Rätsel', scifi: 'Sci-Fi', drama: 'Bewegend', docs: 'Doku', classic: 'Klassiker' } }
};
const tx = (k, ...a) => { let s = (TX[RV.LANG] || TX.en)[k] ?? TX.en[k] ?? k; if (typeof s === 'string') a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };
const e2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const ps = RV.ps;
const IC = {
  dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  swipe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3.5" width="12" height="17" rx="3" transform="rotate(-8 12 12)"/><path d="M3 12h3M18 12h3"/></svg>',
  party: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M13.5 18.5a4.5 4.5 0 0 1 8 0"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.8l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M12 11v6M9 14h6"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.3 2.4-2.6 3.7M6.4 6.5C4.3 7.9 2.7 10 2 12c1 2.5 5 7 10 7 1.7 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.5-9.4C1 7.8 3.5 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4 20.5 4 23 7.8 21.5 11.6 19.5 16.4 12 21 12 21z"/></svg>',
  wrap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
};

/* ---------- moods ---------- */
const MOODS = [
  { id: 'laugh', mv: { with_genres: '35' }, tv: { with_genres: '35' } },
  { id: 'action', mv: { with_genres: '28|12' }, tv: { with_genres: '10759' } },
  { id: 'scary', mv: { with_genres: '27|53' }, tv: { with_genres: '9648' } },
  { id: 'love', mv: { with_genres: '10749' }, tv: { with_genres: '18', with_keywords: '9840' } },
  { id: 'family', mv: { with_genres: '10751|16' }, tv: { with_genres: '10751|16' } },
  { id: 'mystery', mv: { with_genres: '9648|80' }, tv: { with_genres: '9648|80' } },
  { id: 'scifi', mv: { with_genres: '878|14' }, tv: { with_genres: '10765' } },
  { id: 'drama', mv: { with_genres: '18', 'vote_average.gte': 7.4 }, tv: { with_genres: '18', 'vote_average.gte': 7.8 } },
  { id: 'docs', mv: { with_genres: '99' }, tv: { with_genres: '99' } },
  { id: 'classic', mv: { 'primary_release_date.lte': '2004-12-31', sort_by: 'vote_average.desc', 'vote_count.gte': 3000 }, tv: { 'first_air_date.lte': '2006-12-31', sort_by: 'vote_average.desc', 'vote_count.gte': 800 } }
];
const moodName = id => (tx('moods') || {})[id] || id;
const moodParams = (id, tp = 'movie') => { const m = MOODS.find(x => x.id === id); return m ? Object.assign({}, tp === 'tv' ? m.tv : m.mv) : {}; };

/* ---------- hidden titles / genres ---------- */
const hideGet = () => ps.get('hide', {}) || {};
function isHidden(m) {
  const h = hideGet(); if (!m) return false;
  if (h.ids && h.ids[`${m.type}:${m.id}`]) return true;
  if (h.genres && h.genres.length && (m.genres || []).some(g => h.genres.includes(g))) return true;
  return false;
}
function toggleHide(type, id, title, poster) {
  const h = hideGet(); h.ids = h.ids || {};
  const k = `${type}:${id}`;
  if (h.ids[k]) delete h.ids[k]; else h.ids[k] = { title, poster, at: Date.now() };
  ps.set('hide', h); RV.cloudSaveProfile();
  RV.toast(h.ids[k] ? tx('hidden') : tx('unhide'));
  return !!h.ids[k];
}

/* ---------- home strip (moods + quick actions) ---------- */
function homeStrip() {
  const view = RV.view; if (!q('.hdr', view) || q('.rd-strip', view) || RV.KIDS()) return;
  const sh = q('.shelves', view); if (!sh) return;
  const html = `<div class="rd-strip"><div class="rd-acts">
    <button data-rd="surprise">${IC.dice}<span>${e2(tx('surprise'))}</span></button>
    <a href="#/party">${IC.party}<span>${e2(tx('party'))}</span></a>
    <a href="#/swipe">${IC.swipe}<span>${e2(tx('swipe'))}</span></a>
    <a href="#/calendar">${IC.cal}<span>${e2(tx('cal'))}</span></a>
    <a href="#/collections">${IC.folder}<span>${e2(tx('cols'))}</span></a>
    <a href="#/wrapped">${IC.wrap}<span>${e2(tx('wrapped'))}</span></a></div>
    <div class="rd-mq">${e2(tx('moodQ'))}</div><div class="chips rd-moods">${MOODS.map(m => `<a class="chip rd-m-${m.id}" href="#/discover?mood=${m.id}">${e2(moodName(m.id))}</a>`).join('')}<a class="chip" href="#/discover">${IC.filter}${e2(tx('filters'))}</a></div></div>`;
  sh.insertAdjacentHTML('beforebegin', html);
}

/* ---------- discover page with filters ---------- */
const LANGS = ['', 'en', 'ar', 'fr', 'es', 'tr', 'ko', 'ja', 'hi', 'de', 'it'];
async function pDiscover(alive) {
  const prm = new URLSearchParams((location.hash.split('?')[1] || ''));
  const F = Object.assign({ tp: 'movie', mood: '', g: [], xg: [], y1: '', y2: '', rt: '', lang: '', r: '', sort: 'popularity.desc' }, ps.get('dfil', {}), prm.get('mood') ? { mood: prm.get('mood') } : {});
  RV.setTop(tx('discover')); RV.setAmb('');
  const view = RV.view;
  const gl = () => RV.S.genres[F.tp] || [];
  const render = () => {
    view.innerHTML = `<div class="ph"><h1>${e2(F.mood ? moodName(F.mood) : tx('discover'))}</h1></div>
    <div class="chips rd-moods" style="margin-bottom:8px">${MOODS.map(m => `<button class="chip${F.mood === m.id ? ' on' : ''}" data-dm="${m.id}">${e2(moodName(m.id))}</button>`).join('')}</div>
    <details class="rd-fil gl"${F.open ? ' open' : ''}><summary>${IC.filter}<b>${e2(tx('filters'))}</b></summary>
      <div class="rd-fg"><label>${e2(tx('type'))}</label><div class="seg2"><button data-df="tp:movie" class="${F.tp === 'movie' ? 'on' : ''}">${e2(tx('movies'))}</button><button data-df="tp:tv" class="${F.tp === 'tv' ? 'on' : ''}">${e2(tx('series'))}</button></div></div>
      <div class="rd-fg"><label>${e2(tx('genres'))}</label><div class="chips">${gl().map(g => `<button class="chip${F.g.includes(g.id) ? ' on' : ''}" data-dg="${g.id}">${e2(g.name)}</button>`).join('')}</div></div>
      <div class="rd-fg"><label>${e2(tx('exclude'))}</label><div class="chips">${gl().map(g => `<button class="chip x${F.xg.includes(g.id) ? ' on' : ''}" data-dx="${g.id}">${e2(g.name)}</button>`).join('')}</div></div>
      <div class="rd-row"><div class="rd-fg"><label>${e2(tx('years'))}</label><div class="rd-two"><input type="number" min="1920" max="2035" placeholder="${e2(tx('from'))}" value="${e2(F.y1)}" data-dv="y1"><input type="number" min="1920" max="2035" placeholder="${e2(tx('to'))}" value="${e2(F.y2)}" data-dv="y2"></div></div>
        <div class="rd-fg"><label>${e2(tx('runtime'))}</label><select data-dv="rt"><option value="">${e2(tx('any'))}</option>${[60, 90, 120, 150].map(v => `<option value="${v}"${+F.rt === v ? ' selected' : ''}>≤ ${v} min</option>`).join('')}</select></div>
        <div class="rd-fg"><label>${e2(tx('lang'))}</label><select data-dv="lang">${LANGS.map(l => `<option value="${l}"${F.lang === l ? ' selected' : ''}>${l ? l.toUpperCase() : e2(tx('any'))}</option>`).join('')}</select></div>
        <div class="rd-fg"><label>${e2(tx('rating'))}</label><select data-dv="r"><option value="">${e2(tx('any'))}</option>${[5, 6, 7, 8].map(v => `<option value="${v}"${+F.r === v ? ' selected' : ''}>${v}+</option>`).join('')}</select></div>
        <div class="rd-fg"><label>${e2(tx('sort'))}</label><select data-dv="sort">${[['popularity.desc', 'sPop'], ['vote_average.desc', 'sRate'], [F.tp === 'tv' ? 'first_air_date.desc' : 'primary_release_date.desc', 'sNew']].map(([v, k]) => `<option value="${v}"${F.sort === v ? ' selected' : ''}>${e2(tx(k))}</option>`).join('')}</select></div></div>
      <div class="rd-fa"><button class="btn g sm" data-df="reset">${e2(tx('reset'))}</button></div></details>
    <div class="grid rd-grid" id="rdg"></div><div class="rd-more"><button class="btn g" data-df="more" hidden>${e2(tx('more'))}</button></div>`;
  };
  let page = 1;
  const params = () => {
    const p = Object.assign({ sort_by: F.sort, include_adult: 'false', 'vote_count.gte': F.sort === 'vote_average.desc' ? 300 : 40, page }, F.mood ? moodParams(F.mood, F.tp) : {});
    if (F.g.length) p.with_genres = [p.with_genres, F.g.join(',')].filter(Boolean).join(',');
    const xg = [...F.xg, ...((hideGet().genres) || [])]; if (xg.length) p.without_genres = xg.join(',');
    const dk = F.tp === 'tv' ? 'first_air_date' : 'primary_release_date';
    if (F.y1) p[dk + '.gte'] = F.y1 + '-01-01'; if (F.y2) p[dk + '.lte'] = F.y2 + '-12-31';
    if (F.rt) p['with_runtime.lte'] = F.rt; if (F.lang) p.with_original_language = F.lang; if (F.r) p['vote_average.gte'] = F.r;
    if (RV.KIDS()) p.with_genres = F.tp === 'movie' ? '16|10751' : '10762|16';
    return p;
  };
  const load = async (reset) => {
    const g = q('#rdg', view); if (!g) return;
    if (reset) { page = 1; g.innerHTML = Array.from({ length: 12 }, () => '<div class="pc"><div class="im sk"></div></div>').join(''); }
    let r; try { r = await RV.api('/discover/' + F.tp, params()); } catch (e) { return; }
    if (!alive()) return;
    const items = r.results.map(x => RV.norm(x, F.tp)).filter(m => m.poster && RV.okItem(m));
    const html = items.map(RV.posterCard).join('');
    if (reset) g.innerHTML = html || `<p class="note">${e2(tx('none'))}</p>`; else g.insertAdjacentHTML('beforeend', html);
    const mb = q('[data-df=more]', view); if (mb) mb.hidden = page >= r.total_pages;
  };
  const save = () => { const { mood, ...rest } = F; ps.set('dfil', rest); };
  render(); load(true);
  view.onclick = e => {
    const b = e.target.closest('[data-dm],[data-df],[data-dg],[data-dx]'); if (!b) return;
    F.open = !!q('.rd-fil[open]', view);
    if (b.dataset.dm) F.mood = F.mood === b.dataset.dm ? '' : b.dataset.dm;
    else if (b.dataset.dg) { const id = +b.dataset.dg; F.g = F.g.includes(id) ? F.g.filter(x => x !== id) : [...F.g, id]; F.xg = F.xg.filter(x => x !== id); }
    else if (b.dataset.dx) { const id = +b.dataset.dx; F.xg = F.xg.includes(id) ? F.xg.filter(x => x !== id) : [...F.xg, id]; F.g = F.g.filter(x => x !== id); }
    else if (b.dataset.df === 'more') { page++; load(false); return; }
    else if (b.dataset.df === 'reset') Object.assign(F, { g: [], xg: [], y1: '', y2: '', rt: '', lang: '', r: '', sort: 'popularity.desc', mood: '' });
    else if (b.dataset.df.startsWith('tp:')) { F.tp = b.dataset.df.slice(3); F.g = []; F.xg = []; }
    save(); render(); load(true);
  };
  view.onchange = e => { const el = e.target.closest('[data-dv]'); if (!el) return; F[el.dataset.dv] = el.value; F.open = true; save(); render(); load(true); };
}

/* ---------- taste & Surprise me ---------- */
function topGenres() {
  const cnt = {};
  [...(S.list || []), ...Object.values(S.cw || {})].forEach(x => (x.genres || []).forEach(g => { cnt[g] = (cnt[g] || 0) + 1; }));
  return Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(x => +x[0]).slice(0, 4);
}
async function surprise() {
  const tp = Math.random() < 0.7 ? 'movie' : 'tv';
  const tg = topGenres().filter(g => (RV.S.genres[tp] || []).some(x => x.id === g));
  const p = { sort_by: 'popularity.desc', 'vote_count.gte': 400, 'vote_average.gte': 6.5, include_adult: 'false', page: 1 + (Math.random() * 6 | 0) };
  if (tg.length) p.with_genres = tg[Math.random() * tg.length | 0];
  if (RV.KIDS()) p.with_genres = tp === 'movie' ? '16|10751' : '10762|16';
  let r; try { r = await RV.api('/discover/' + tp, p); } catch (e) { return; }
  const seen = new Set([...(S.list || []).map(x => x.type + ':' + x.id), ...Object.keys(S.cw || {})]);
  const pool = r.results.map(x => RV.norm(x, tp)).filter(m => m.back && RV.okItem(m) && !seen.has(m.type + ':' + m.id));
  const m = pool[Math.random() * pool.length | 0]; if (!m) return;
  RV.ITEMS.set(m.type + ':' + m.id, m);
  RV.sheet(`<div class="rd-sur"><div class="rd-sbg" style="background-image:url('${e2(RV.im(m.back, 'w1280'))}')"><span class="rd-dice">${IC.dice}</span></div>
    <div class="rd-sb"><small>${e2(tx('why'))}</small><h2>${e2(m.title)}</h2><p class="rd-meta">${e2(RV.metaLine(m))}${m.vote ? ` · ★ ${m.vote.toFixed(1)}` : ''}</p><p class="rd-ov">${e2((m.overview || '').slice(0, 260))}</p>
    <div class="rd-sa"><a class="btn w" href="#/${m.type}/${m.id}" data-close>${e2(tx('details'))}</a><button class="btn g" data-rd="surprise">${IC.dice}${e2(tx('another'))}</button></div></div></div>`);
}

/* ---------- Movie Swipe (solo) ---------- */
async function pSwipe(alive) {
  RV.setTop(tx('swipe')); RV.setAmb('');
  const view = RV.view;
  view.innerHTML = `<div class="ph"><h1>${e2(tx('swipe'))}</h1></div><p class="note" style="padding:0 var(--pad)">${e2(tx('swipeSub'))}</p><div class="chips rd-moods" id="rsm">${MOODS.map(m => `<button class="chip" data-sm="${m.id}">${e2(moodName(m.id))}</button>`).join('')}</div><div class="rd-swipe" id="rsw"></div>`;
  let deck = [], i = 0, mood = '';
  const fill = async () => {
    const tp = 'movie';
    const r = await RV.api('/discover/' + tp, Object.assign({ sort_by: 'popularity.desc', 'vote_count.gte': 300, include_adult: 'false', page: 1 + (Math.random() * 8 | 0) }, mood ? moodParams(mood, tp) : {})).catch(() => ({ results: [] }));
    if (!alive()) return;
    const seen = new Set((S.list || []).map(x => x.type + ':' + x.id));
    deck = r.results.map(x => RV.norm(x, tp)).filter(m => m.poster && RV.okItem(m) && !seen.has(m.type + ':' + m.id)); i = 0; draw();
  };
  const draw = () => {
    const box = q('#rsw', view); if (!box) return;
    const m = deck[i];
    if(!m){
      if(deck.length){deck=[];fill();return}
      box.innerHTML='<div class="empty"><b>'+e2(RV.t('mylist'))+'</b><p>'+e2(['ar','dar'].includes(RV.LANG)?'ما بقا حتى اقتراح جديد فهاد المجموعة':'No new titles in this selection')+'</p><button class="btn w" type="button">'+e2(RV.t('retry'))+'</button></div>';
      q('button',box).onclick=()=>fill();
      return;
    }
    RV.ITEMS.set(m.type + ':' + m.id, m);
    box.innerHTML = `<div class="rd-card" id="rdc"><img src="${e2(RV.im(m.poster, 'w500'))}" alt=""><div class="rd-ci"><b>${e2(m.title)}</b><small>${e2(RV.metaLine(m))}${m.vote ? ` · ★ ${m.vote.toFixed(1)}` : ''}</small></div><span class="rd-st like">${e2(tx('like'))}</span><span class="rd-st nope">${e2(tx('nope'))}</span></div>
      <div class="rd-btns"><button class="rd-no" data-sw="0">${IC.x}</button><a class="rd-inf" href="#/${m.type}/${m.id}">i</a><button class="rd-yes" data-sw="1">${IC.heart}</button></div>`;
    drag(q('#rdc', box));
  };
  const act = like => {
    const m = deck[i], c = q('#rdc', view); if (!m) return;
    if (like && !RV.inList(m.type, m.id)) RV.toggleList(m.type + ':' + m.id);
    if (c) c.classList.add(like ? 'go-like' : 'go-nope');
    i++; setTimeout(draw, 280);
  };
  function drag(c) {
    if (!c) return; let x0 = null, dx = 0;
    const rtl = document.documentElement.dir === 'rtl';
    c.onpointerdown = e => { x0 = e.clientX; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; };
    c.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; c.classList.toggle('l', (rtl ? -dx : dx) > 50); c.classList.toggle('n', (rtl ? -dx : dx) < -50); };
    c.onpointerup = () => { if (x0 === null) return; x0 = null; c.style.transition = ''; const v = rtl ? -dx : dx; if (Math.abs(v) > 90) act(v > 0); else { c.style.transform = ''; c.classList.remove('l', 'n'); } dx = 0; };
  }
  view.onclick = e => {
    const s = e.target.closest('[data-sw]'); if (s) { act(s.dataset.sw === '1'); return; }
    const m = e.target.closest('[data-sm]'); if (m) { mood = mood === m.dataset.sm ? '' : m.dataset.sm; qa('[data-sm]', view).forEach(x => x.classList.toggle('on', x.dataset.sm === mood)); fill(); }
  };
  fill();
}

/* ---------- collections ---------- */
const colsGet = () => ps.get('cols', []) || [];
const colsSet = c => { ps.set('cols', c); RV.cloudSaveProfile(); };
function addToCol(type, id) {
  const m = RV.ITEMS.get(type + ':' + id) || { type, id };
  const cols = colsGet();
  RV.sheet(`<div class="rd-cs"><div class="rd-sh"><h3>${IC.folder}${e2(tx('addCol'))}</h3><button class="sq" data-close>${IC.x}</button></div>
    <div class="rd-cl">${cols.map(c => `<button data-cadd="${e2(c.id)}"><span class="rd-cth">${(c.items || []).slice(0, 3).map(x => `<img src="${e2(RV.im(x.poster, 'w92'))}" alt="">`).join('')}</span><b>${e2(c.name)}</b><small>${(c.items || []).some(x => x.type === type && +x.id === +id) ? e2(tx('added')) : e2(tx('items', (c.items || []).length))}</small></button>`).join('')}</div>
    <form class="rd-nc" id="rdnc"><input maxlength="30" placeholder="${e2(tx('colName'))}" required><button class="btn w sm">${e2(tx('create'))}</button></form></div>`, box => {
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-cadd]'); if (!b) return;
      const all = colsGet(), c = all.find(x => x.id === b.dataset.cadd); if (!c) return;
      c.items = c.items || [];
      const i = c.items.findIndex(x => x.type === type && +x.id === +id);
      if (i >= 0) c.items.splice(i, 1); else c.items.unshift({ type, id: +id, title: m.title || '', poster: m.poster || '' });
      colsSet(all); RV.toast(tx('added')); history.back();
    });
    q('#rdnc', box).onsubmit = e => { e.preventDefault(); const n = q('#rdnc input', box).value.trim(); if (!n) return; const all = colsGet(); all.unshift({ id: 'c' + Date.now().toString(36), name: n, items: [{ type, id: +id, title: m.title || '', poster: m.poster || '' }] }); colsSet(all); RV.toast(tx('added')); history.back(); };
  });
}
async function pCols() {
  RV.setTop(tx('cols')); RV.setAmb('');
  const view = RV.view, cols = colsGet();
  view.innerHTML = `<div class="ph"><h1>${e2(tx('cols'))}</h1></div>
    <form class="rd-nc page" id="rdnc2"><input maxlength="30" placeholder="${e2(tx('newCol'))}" required><button class="btn w sm">${e2(tx('create'))}</button></form>
    <div class="rd-cgrid">${cols.map(c => `<a class="rd-col gl" href="#/collection/${e2(c.id)}"><span class="rd-cth big">${(c.items || []).slice(0, 4).map(x => `<img src="${e2(RV.im(x.poster, 'w185'))}" alt="">`).join('') || `<i>${IC.folder}</i>`}</span><b>${e2(c.name)}</b><small>${e2(tx('items', (c.items || []).length))}</small></a>`).join('')}</div>`;
  q('#rdnc2', view).onsubmit = e => { e.preventDefault(); const n = q('#rdnc2 input', view).value.trim(); if (!n) return; const all = colsGet(); all.unshift({ id: 'c' + Date.now().toString(36), name: n, items: [] }); colsSet(all); pCols(); };
}
async function pCol(id) {
  const c = colsGet().find(x => x.id === decodeURIComponent(id));
  RV.setTop(c ? c.name : ''); RV.setAmb('');
  const view = RV.view;
  if (!c) { view.innerHTML = `<p class="note">${e2(tx('empty'))}</p>`; return; }
  view.innerHTML = `<div class="ph"><h1>${e2(c.name)}</h1><button class="btn g sm dn" data-cdel>${e2(tx('del'))}</button></div><div class="grid rd-grid">${(c.items || []).map(x => RV.posterCard({ id: x.id, type: x.type, title: x.title, poster: x.poster })).join('') || `<p class="note">${e2(tx('empty'))}</p>`}</div>`;
  q('[data-cdel]', view).onclick = () => { colsSet(colsGet().filter(x => x.id !== c.id)); location.hash = '#/collections'; };
}

/* ---------- release calendar + reminders ---------- */
const remGet = () => ps.get('rem', []) || [];
function toggleRem(it) {
  const r = remGet(), k = it.k, i = r.findIndex(x => x.k === k);
  if (i >= 0) r.splice(i, 1); else r.push(it);
  ps.set('rem', r); RV.cloudSaveProfile(); RV.toast(i >= 0 ? tx('unhide') : tx('reminded'));
  return i < 0;
}
async function pCal(alive) {
  RV.setTop(tx('cal')); RV.setAmb('');
  const view = RV.view;
  view.innerHTML = `<div class="ph"><h1>${e2(tx('cal'))}</h1></div><div class="rd-cal" id="rdcal"><div class="sk" style="height:200px;border-radius:20px;margin:0 var(--pad)"></div></div>`;
  const today = new Date().toISOString().slice(0, 10), lim = new Date(Date.now() + 120 * 864e5).toISOString().slice(0, 10);
  const items = [];
  const shows = (S.list || []).filter(x => x.type === 'tv').slice(0, 15);
  await Promise.all(shows.map(async s => { try { const d = await RV.api('/tv/' + s.id); const n = d.next_episode_to_air; if (n && n.air_date >= today) items.push({ k: `tv:${s.id}:${n.season_number}:${n.episode_number}`, type: 'tv', id: s.id, title: d.name, poster: d.poster_path, date: n.air_date, sub: `${tx('epNext')} · S${n.season_number}E${n.episode_number}${n.name ? ' · ' + n.name : ''}`, mine: true }); } catch (e) {} }));
  try {
    const pages = await Promise.all([1, 2].map(p => RV.api('/discover/movie', { 'primary_release_date.gte': today, 'primary_release_date.lte': lim, sort_by: 'popularity.desc', region: S.region, with_release_type: '3|2', page: p, include_adult: 'false' })));
    pages.flatMap(r => r.results).filter(x => x.poster_path && x.release_date).forEach(x => { if (RV.okItem(RV.norm(x, 'movie'))) items.push({ k: 'movie:' + x.id, type: 'movie', id: x.id, title: x.title, poster: x.poster_path, date: x.release_date, sub: tx('upcoming') }); });
  } catch (e) {}
  if (!alive()) return;
  items.sort((a, b) => a.date.localeCompare(b.date));
  const rem = new Set(remGet().map(x => x.k));
  const months = {};
  items.forEach(it => { const m = it.date.slice(0, 7); (months[m] = months[m] || []).push(it); });
  const loc = RV.LANG === 'dar' ? 'ar-MA' : RV.LANG;
  q('#rdcal', view).innerHTML = Object.entries(months).map(([m, list]) => `<h3 class="rd-mh">${e2(new Date(m + '-15').toLocaleDateString(loc, { month: 'long', year: 'numeric' }))}</h3>
    <div class="rd-cl2">${list.map(it => { const d = new Date(it.date + 'T12:00'); return `<div class="rd-ci2 gl${it.mine ? ' mine' : ''}"><div class="rd-day"><b>${d.getDate()}</b><small>${e2(d.toLocaleDateString(loc, { weekday: 'short' }))}</small></div><a href="#/${it.type}/${it.id}"><img src="${e2(RV.im(it.poster, 'w154'))}" alt=""></a><div class="rd-ct"><b>${e2(it.title)}</b><small>${e2(it.sub)}${it.mine ? ' · ' + e2(tx('inList')) : ''}</small></div><button class="rd-rem${rem.has(it.k) ? ' on' : ''}" data-rem='${e2(JSON.stringify(it))}' title="${e2(tx('remind'))}">${IC.bell}</button></div>`; }).join('')}</div>`).join('') || `<p class="note">${e2(tx('none'))}</p>`;
  view.onclick = e => { const b = e.target.closest('[data-rem]'); if (!b) return; const it = JSON.parse(b.dataset.rem); b.classList.toggle('on', toggleRem(it)); };
}
function checkReminders() {
  const today = new Date().toISOString().slice(0, 10), r = remGet(); let ch = false;
  r.filter(x => x.date <= today && !x.done).forEach(x => {
    x.done = true; ch = true;
    if (window.RIVORA_EXT && RIVORA_EXT.addLocal) RIVORA_EXT.addLocal({ id: 'rem_' + x.k, kind: 'popup', title: tx('remNow', x.title), body: x.sub || '', image: x.poster ? RV.im(x.poster, 'w780') : '', cta: { label: tx('details'), url: `#/${x.type}/${x.id}` }, created: Date.now(), target: {} });
    else RV.toast(tx('remNow', x.title));
  });
  if (ch) { ps.set('rem', r.filter(x => !x.done || x.date > new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10))); RV.cloudSaveProfile(); }
}

/* ---------- RIVORA Wrapped ---------- */
async function pWrapped() {
  RV.setTop(tx('wrapped')); RV.setAmb('');
  const view = RV.view;
  const st = (window.RIVORA_EXT && RIVORA_EXT.stats && RIVORA_EXT.stats()) || { xp: 0, minutes: 0, titles: 0 };
  const lv = window.RIVORA_EXT ? RIVORA_EXT.levelOf(st.xp) : { L: 1 };
  const rk = window.RIVORA_EXT ? RIVORA_EXT.RANKS[RIVORA_EXT.rankOf(lv.L)].id : 'bronze';
  const tg = topGenres(); const gn = tg.length ? RV.gname(tg[0]) : '—';
  const top = (S.list || [])[0];
  const yr = new Date().getFullYear();
  const slides = [
    { c: 'a', big: String(yr), sub: tx('wTitle') },
    { c: 'b', big: (st.minutes || 0).toLocaleString(), sub: tx('wMin'), small: tx('hours', Math.round((st.minutes || 0) / 60)) },
    { c: 'c', big: (st.titles || 0).toLocaleString(), sub: tx('wTitles') },
    { c: 'd', big: gn, sub: tx('wGenre') },
    { c: 'e', big: String(lv.L), sub: tx('wRank'), small: rk.toUpperCase() },
    { c: 'f', big: String((S.list || []).length), sub: tx('wList'), img: top && top.poster ? RV.im(top.poster, 'w342') : '' }
  ];
  let i = 0;
  const draw = () => {
    const s = slides[i];
    view.innerHTML = `<div class="rw rw-${s.c}"><div class="rw-bars">${slides.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="rw-in">${s.img ? `<img src="${e2(s.img)}" alt="">` : ''}<div class="rw-big">${e2(s.big)}</div><div class="rw-sub">${e2(s.sub)}</div>${s.small ? `<div class="rw-sm">${e2(s.small)}</div>` : ''}</div>
      <div class="rw-act">${i === slides.length - 1 ? `<button class="btn w" data-wr="share">${e2(tx('wShare'))}</button><a class="btn g" href="#/">${e2(tx('wDone'))}</a>` : `<button class="btn w" data-wr="next">${e2(tx('wNext'))}</button>`}</div></div>`;
  };
  view.onclick = e => {
    const b = e.target.closest('[data-wr]');
    if (b && b.dataset.wr === 'share') { const txt = `RIVORA Wrapped ${yr}: ${st.minutes || 0} ${tx('wMin')} · ${st.titles || 0} ${tx('wTitles')} · ${tx('wGenre')}: ${gn}`; if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else navigator.clipboard.writeText(txt).then(() => RV.toast('OK')); return; }
    if (b || e.target.closest('.rw')) { if (i < slides.length - 1) { i++; draw(); } }
  };
  draw();
}

/* ---------- detail page buttons ---------- */
window.RVH = window.RVH || {};
const prevDetail = window.RVH.detail;
window.RVH.detail = (tp, id, m, d) => {
  if (prevDetail) prevDetail(tp, id, m, d);
  const sec = q('#view .dsec'); if (!sec || q('[data-rdcol]', sec)) return;
  const h = hideGet().ids || {};
  sec.insertAdjacentHTML('beforeend', `<button class="btn g ic" data-rdcol="${tp}:${id}" title="${e2(tx('addCol'))}" aria-label="${e2(tx('addCol'))}">${IC.folder}</button><button class="btn g ic${h[tp + ':' + id] ? ' on' : ''}" data-rdhide="${tp}:${id}" title="${e2(tx('hide'))}" aria-label="${e2(tx('hide'))}">${IC.eyeOff}</button>${RV.PLV() >= 2 ? `<button class="btn g ic" data-rpp="create" title="Watch Party" aria-label="Watch Party">${IC.party}</button>` : ''}`);
};
const prevHome = window.RVH.home;
window.RVH.home = f => { if (prevHome) prevHome(f); setTimeout(homeStrip, 30); };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-rd],[data-rdcol],[data-rdhide],[data-unhide]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.dataset.rd === 'surprise') { if (q('#layer.open')) history.back(); setTimeout(surprise, q('#layer.open') ? 450 : 0); return; }
  if (b.dataset.rdcol) { const [tp, id] = b.dataset.rdcol.split(':'); addToCol(tp, +id); return; }
  if (b.dataset.rdhide) { const [tp, id] = b.dataset.rdhide.split(':'); const m = RV.ITEMS.get(tp + ':' + id) || {}; b.classList.toggle('on', toggleHide(tp, id, m.title, m.poster)); return; }
  if (b.dataset.unhide) { const h = hideGet(); delete (h.ids || {})[b.dataset.unhide]; ps.set('hide', h); RV.cloudSaveProfile(); b.closest('.rd-hrow').remove(); }
}, true);

/* settings: hidden titles section */
function settingsHidden() {
  const acct = q('#view a.acct'); if (!acct || q('.rd-hid')) return;
  const ids = Object.entries(hideGet().ids || {});
  const box = document.createElement('details'); box.className = 'rd-hid gl';
  box.innerHTML = `<summary>${IC.eyeOff}<b>${e2(tx('hiddenT'))}</b><small>${ids.length}</small></summary>${ids.length ? ids.map(([k, v]) => `<div class="rd-hrow">${v.poster ? `<img src="${e2(RV.im(v.poster, 'w92'))}" alt="">` : ''}<span>${e2(v.title || k)}</span><button class="btn g sm" data-unhide="${e2(k)}">${e2(tx('unhide'))}</button></div>`).join('') : `<p class="note">${e2(tx('hiddenNone'))}</p>`}`;
  const anchor = q('.rx-setn') || q('.rp-set') || acct; anchor.after(box);
}
let dT = 0;
new MutationObserver(() => { clearTimeout(dT); dT = setTimeout(() => { if (location.hash.startsWith('#/settings') && !location.hash.slice(10)) settingsHidden(); if (/^#?\/?$/.test(location.hash.replace('#', '')) || location.hash === '#/' || location.hash === '') homeStrip(); }, 120); }).observe(document.body, { childList: true, subtree: true });

/* routes */
RV.R.push([/^\/discover$/, pDiscover, 'deep'], [/^\/swipe$/, pSwipe, 'deep'], [/^\/collections$/, pCols, 'deep'], [/^\/collection\/(.+)$/, pCol, 'deep'], [/^\/calendar$/, pCal, 'deep'], [/^\/wrapped$/, pWrapped, 'deep']);

let lastPid = null;
setInterval(() => { if (RV.PID && RV.PID !== lastPid) { lastPid = RV.PID; setTimeout(checkReminders, 4000); } }, 1500);

window.RVD = { MOODS, moodName, moodParams, isHidden, surprise, topGenres };
})();
