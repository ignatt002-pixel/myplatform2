/* ===================================================
   icons.js  —  иконки платформы в одном месте

   Устройство: ICONS хранит только «внутренность» иконки (линии и контуры), а общие атрибуты
   (размер сетки, обводка, скругления) подставляет iconSvg(). Так их не нужно копировать
   в каждую иконку. Все иконки в стиле Lucide (lucide.dev): сетка 24×24, обводка currentColor,
   поэтому цвет иконки задаёт цвет текста вокруг неё (в кружке урока — белый).

   КАК ДОБАВИТЬ ИКОНКУ:
     1) возьми SVG (например, на lucide.dev → Copy SVG);
     2) вставь в ICONS всё, что лежит ВНУТРИ тега <svg>, под коротким именем;
     3) вызывай:  iconSvg('brain')   или   iconSvg('brain', { size: 40, stroke: 2.5, className: 'my-icon' })
        — вернётся строка с готовым <svg>, её можно положить в innerHTML.

   Подключается в index.html ПЕРЕД script.js:  <script src="icons.js" defer></script>
   =================================================== */

const ICONS = {
    // Мозг — урок с генератором заданий (Lucide «brain», ISC)
    brain:
        '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>' +
        '<path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>' +
        '<path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>' +
        '<path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/>' +
        '<path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/>' +
        '<path d="M3.477 10.896a4 4 0 0 1 .585-.396"/>' +
        '<path d="M19.938 10.5a4 4 0 0 1 .585.396"/>' +
        '<path d="M6 18a4 4 0 0 1-1.967-.516"/>' +
        '<path d="M19.967 17.484A4 4 0 0 1 18 18"/>'
};

function iconSvg(name, opts) {
    const o = opts || {};
    const body = ICONS[name];
    if (body === undefined) {
        console.error('icons.js: нет иконки «' + name + '». Есть: ' + Object.keys(ICONS).join(', '));
        return '';
    }
    const size = o.size || 24;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + size + '" height="' + size + '"' +
        ' fill="none" stroke="currentColor" stroke-width="' + (o.stroke || 2) + '"' +
        ' stroke-linecap="round" stroke-linejoin="round"' +
        (o.className ? ' class="' + o.className + '"' : '') + ' aria-hidden="true">' + body + '</svg>';
}
