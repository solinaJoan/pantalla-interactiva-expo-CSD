const premis = [
  { "Categoria": "Premis", "Titol": "Inferus", "Autoria": "Gisela Riba", "Any": "2024", "Video": "edc326312.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "Quiso negro", "Autoria": "Ester Guntín", "Any": "2023", "Video": "edc320435-R.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "The weak side", "Autoria": "Marina Fueyo", "Any": "2022", "Video": "Premi-de-Dansa-2022.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "Black sun", "Autoria": "María Jurado", "Any": "2021", "Video": "Premi-Dansa-2021.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "Oblivion", "Autoria": "Silvia Batet", "Any": "2020", "Video": "Premi-DANSA-2020.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "LUA°", "Autoria": "Andrea Jiménez", "Any": "2019", "Video": "Premi-Dansa-2019.mp4", "Miniatura": "" },
  { "Categoria": "Premis", "Titol": "Lord M-27", "Autoria": "Javier Guerrero", "Any": "2018", "Video": "Premi-dansa-2018.mp4", "Miniatura": "" }
];

const repertoris = [
  { "Categoria": "Repertoris", "Titol": "Mostra de repertoris. Curs 2025-2026", "Autoria": "", "Any": "2026", "Video": "edc359619.mp4", "Miniatura": "" },
  { "Categoria": "Repertoris", "Titol": "Mostra de repertoris. Curs 2024-2025", "Autoria": "", "Any": "2025", "Video": "edc334105.mp4", "Miniatura": "" },
  { "Categoria": "Repertoris", "Titol": "Mostra de repertoris. Curs 2023-2024", "Autoria": "", "Any": "2024", "Video": "edc321308.mp4", "Miniatura": "" },
  { "Categoria": "Repertoris", "Titol": "Mostra de repertoris. Curs 2021-2022", "Autoria": "", "Any": "2022", "Video": "Mostra-de-repertoris-2022.mp4", "Miniatura": "" },
  { "Categoria": "Repertoris", "Titol": "Mostra de repertoris. Curs 2020-2021", "Autoria": "", "Any": "2021", "Video": "Mostra-de-repertoris-2021.mp4", "Miniatura": "" },
];

const tallers = [
  { "Categoria": "Tallers", "Titol": "Tallers de 3r. Curs 2023-2024", "Autoria": "", "Any": "2024", "Video": "edc321915.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Acte de cloenda. Curs  2018-2019", "Autoria": "", "Any": "2019", "Video": "GALA-CSD-2019.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Tallers 3r. Curs 2016-2017", "Autoria": "", "Any": "2017", "Video": "Tallers-3er-CSD-2017VM-10-00399.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Mostra de treballs. Curs 2015-2016", "Autoria": "", "Any": "2016", "Video": "Mostra-treballs-CSD-2015-16VM-10-00301.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Tallers de 3r. Curs 2014-2015", "Autoria": "", "Any": "2015", "Video": "Tallers-3r-CSD--VM-10-00247.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Tallers de 3r.  Curs 2013-2014", "Autoria": "", "Any": "2014", "Video": "Tallers-3er-CSD-2014-VM-10-00160.mp4", "Miniatura": "" },
  { "Categoria": "Tallers", "Titol": "Tallers de 4t. Curs 2012-2013", "Autoria": "", "Any": "2013", "Video": "Tallers-4t-curs-CSD-2013.mp4", "Miniatura": "" },
];

const tfg = [
  { "Categoria": "TFG", "Titol": "Krèas", "Autoria": "Andrea Sánchez", "Any": "2026", "Video": "edc346292.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Volver a la pista. Cerrar los ojos. Atravesar el umbral. Megacrew de los huesos", "Autoria": "Esther Solé Alarcón", "Any": "2026", "Video": "edc353964.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "No lo encuentro", "Autoria": "Andrea Molgosa", "Any": "2026", "Video": "edc354085.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "(NC)", "Autoria": "Maria D'Horce", "Any": "2026", "Video": "edc357430.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "On demand: the book of sand [catalogue]", "Autoria": "Alina Sokulska", "Any": "2026", "Video": "edc360369.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Ser intermedio", "Autoria": "Inés Sancho Gómez", "Any": "2026", "Video": "edc360370.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Bellánima", "Autoria": "Júlia Romero", "Any": "2024", "Video": "edc320959.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "L'invisible / 32 Rue Vandenbranden / Camí de silenci", "Autoria": "Blanca San Miguel de las Heras", "Any": "2024", "Video": "edc321332.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "The tempest replica / Las cosas en la distancia / Young blood", "Autoria": "Laura Morán Martín", "Any": "2022", "Video": "tempest-cosas-young.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "littleBLACK SUNshine", "Autoria": "María Jurado", "Any": "2021", "Video": "little-BLACK-SUNshine.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Bailes de histéricas", "Autoria": "Carmen Muñoz", "Any": "2019", "Video": "Bailes-de-histe--ricas.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Wonder fool world. Inspite of wishing and wanting. Second person", "Autoria": "Alma Steiner", "Any": "2019", "Video": "WONDER-FOOL-WORLD.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Cinco caras y una cruz", "Autoria": "Amanda Rubio", "Any": "2016", "Video": "Cinco-caras-y-una-cruz--VM-10-00338.mp4", "Miniatura": "" },
  { "Categoria": "TFG", "Titol": "Choque 1", "Autoria": "Anna Roblas", "Any": "2006", "Video": "edc359450-01.mp4", "Miniatura": "" }
];

const DATA = { repertoris, tallers, tfg, premis };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Genera les targetes de cada categoria a partir dels arrays
Object.entries(DATA).forEach(([cat, items]) => {
    const box = document.querySelector('[data-cards="' + cat + '"]');
    if (!box) return;
    box.innerHTML = items.map((v, i) => {
        const meta = [v.Autoria && v.Autoria.trim(), v.Any && String(v.Any).trim()].filter(Boolean).join(' · ');
        // Sense miniatura: es mostra un fotograma del propi vídeo (a 1 s)
        const media = v.Miniatura
            ? '<img src="imatges/' + esc(v.Miniatura) + '" alt="Miniatura de ' + esc(v.Titol) + '">'
            : '<video src="videos/' + esc(v.Categoria) + '/' + esc(v.Video) + '#t=1" preload="metadata" muted playsinline tabindex="-1"></video>';
        return '<button class="card" data-cat="' + cat + '" data-idx="' + i + '">' +
            media +
            '<div><strong>' + esc(v.Titol) + '</strong>' +
            (meta ? '<small>' + esc(meta) + '</small>' : '') +
            '</div></button>';
    }).join('');
});

let current = 'index', previous = 'index';

function show(name, push = true) {
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === name));
    if (push) { previous = current; current = name; location.hash = name === 'index' ? '' : name; }
}

const nativeVideo = document.querySelector('[data-video-native]');

function stopVideo() {
    nativeVideo.pause();
    nativeVideo.removeAttribute('src');
    nativeVideo.load();
}

document.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (go) { show(go.dataset.go); return }

    const card = e.target.closest('[data-video-card], .card[data-cat]');
    if (card) {
        const v = DATA[card.dataset.cat][+card.dataset.idx];
        previous = card.dataset.cat; current = 'player';
        nativeVideo.src = 'videos/' + v.Categoria + '/' + v.Video;
        nativeVideo.play().catch(() => { });
        show('player', false);
        location.hash = 'video-' + v.Video;
        return
    }

    if (e.target.closest('[data-action=back]')) {
        stopVideo();
        show(previous)
    }
});

window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (['repertoris', 'tallers', 'tfg', 'premis'].includes(h)) show(h, false);
    else if (!h) show('index', false)
});

if (location.hash) window.dispatchEvent(new Event('hashchange'));