(function () {
  // Natural Earth 110m simplified land polygons (Public Domain) projected to 1000x480
  const WORLD_LAND_PATHS = ["M311.7,383.7 L319.4,385.9 L307.8,388.0 L292.5,380.8 L302.5,384.3 L309.4,380.3 L311.7,383.7 Z", "M903.9,348.8 L911.9,349.1 L910.8,355.2 L905.6,356.0 L903.9,348.8 Z", "M980.6,349.1 L983.9,350.1 L980.8,357.1 L970.3,364.3 L963.1,363.2 L980.6,349.1 Z", "M985.0,336.5 L995.8,340.5 L986.7,351.2 L979.4,332.0 L985.0,336.5 Z", "M639.2,276.3 L630.8,306.4 L622.2,306.7 L623.3,283.2 L636.7,272.0 L639.2,276.3 Z", "M898.9,276.8 L924.7,307.5 L925.3,322.4 L916.7,339.7 L906.4,344.0 L890.6,341.3 L883.9,331.7 L880.0,334.1 L882.8,327.7 L877.8,333.1 L864.7,324.0 L827.8,333.6 L819.4,331.2 L821.4,324.3 L814.7,309.6 L816.9,298.1 L835.8,292.5 L849.2,277.9 L860.0,280.0 L867.8,269.6 L879.2,271.7 L876.4,280.0 L889.4,287.2 L894.7,269.3 L898.9,276.8 Z", "M922.2,254.7 L911.9,255.2 L922.5,250.9 L922.2,254.7 Z", "M872.5,243.2 L876.4,249.1 L884.2,244.5 L901.7,250.4 L918.6,268.3 L901.9,260.3 L896.1,264.8 L882.2,262.4 L883.1,254.4 L869.4,250.9 L866.7,247.5 L871.4,245.9 L862.5,242.4 L872.5,243.2 Z", "M847.8,236.3 L833.9,239.5 L835.8,243.7 L842.5,241.6 L837.5,245.1 L842.2,254.1 L836.1,246.9 L831.7,254.4 L833.3,238.4 L847.8,236.3 Z", "M793.9,255.7 L785.0,251.2 L764.7,225.3 L788.3,239.7 L794.7,248.3 L793.9,255.7 Z", "M827.5,235.2 L830.6,237.6 L822.5,250.7 L806.1,247.7 L803.1,241.3 L804.7,234.7 L824.2,221.6 L831.1,225.6 L827.5,235.2 Z", "M851.1,217.6 L848.3,225.1 L843.3,219.2 L838.6,220.8 L848.3,213.9 L851.1,217.6 Z", "M836.9,190.7 L838.1,201.9 L844.7,206.7 L835.0,202.9 L836.9,190.7 Z", "M298.3,186.9 L310.3,190.4 L294.7,192.0 L298.3,186.9 Z", "M278.6,179.2 L293.9,185.9 L283.9,186.9 L272.8,179.7 L263.9,181.6 L278.6,179.2 Z", "M836.7,179.2 L833.6,177.1 L837.5,172.5 L836.7,179.2 Z", "M891.7,141.1 L889.7,146.4 L877.2,150.7 L863.9,149.6 L866.7,151.7 L861.7,156.3 L859.4,151.2 L885.8,139.2 L889.7,130.1 L894.2,133.3 L891.7,141.1 Z", "M899.7,122.1 L904.2,124.5 L888.9,129.1 L894.4,118.4 L899.7,122.1 Z", "M344.2,104.8 L342.2,107.2 L352.5,110.1 L352.5,115.5 L335.3,113.1 L344.2,104.8 Z", "M898.9,104.8 L901.9,109.3 L897.8,108.5 L898.6,117.1 L894.7,117.3 L893.6,97.9 L896.4,94.9 L898.9,104.8 Z", "M481.1,100.5 L472.2,101.9 L473.1,96.3 L481.4,92.8 L481.1,100.5 Z", "M491.7,83.7 L488.6,86.4 L494.4,86.1 L491.4,90.7 L504.7,99.5 L503.9,103.2 L485.6,106.7 L490.6,102.9 L485.3,101.3 L487.2,97.3 L491.9,96.0 L483.1,88.5 L491.7,83.7 Z", "M263.3,64.8 L277.5,70.1 L257.8,70.7 L263.3,64.8 Z", "M459.7,62.7 L462.2,66.4 L448.1,70.7 L432.5,65.1 L459.7,62.7 Z", "M13.9,62.4 L28.1,64.0 L19.4,68.5 L3.6,63.7 L0.0,66.7 L0.0,56.0 L13.9,62.4 Z", "M248.6,54.7 L257.2,60.8 L262.5,53.6 L270.6,54.1 L274.2,59.7 L241.1,74.7 L236.9,82.9 L243.6,87.7 L271.4,93.1 L278.1,103.5 L281.7,99.7 L278.3,94.1 L287.5,89.3 L281.9,83.2 L283.1,73.9 L295.0,73.6 L306.7,77.1 L312.2,84.8 L320.6,79.2 L345.3,101.1 L333.3,106.1 L315.6,106.1 L302.5,115.2 L319.2,108.8 L320.8,116.8 L333.9,117.6 L318.3,124.0 L316.1,121.3 L321.1,119.2 L313.6,119.7 L303.3,125.6 L305.6,129.1 L290.3,134.7 L289.2,140.8 L288.1,135.5 L289.7,145.1 L274.2,156.3 L276.7,172.8 L266.4,159.7 L231.7,164.5 L228.1,180.3 L232.5,188.5 L237.8,191.7 L258.9,183.2 L253.1,197.6 L269.2,200.0 L266.9,209.6 L271.7,216.0 L286.7,217.1 L300.6,206.9 L300.8,215.7 L305.8,207.5 L310.6,211.7 L328.1,211.5 L337.5,221.9 L357.5,228.8 L360.0,240.3 L388.9,247.7 L401.1,253.6 L403.6,259.5 L391.7,276.8 L386.4,298.4 L367.8,306.4 L350.6,331.7 L337.8,330.4 L342.2,338.4 L319.2,349.6 L323.6,353.6 L312.2,363.5 L316.7,368.3 L308.1,375.2 L310.6,379.5 L301.7,383.7 L291.9,379.5 L290.0,369.9 L294.2,365.1 L290.0,364.3 L298.1,353.1 L293.6,355.2 L305.0,292.8 L288.9,278.9 L274.4,256.3 L278.3,247.2 L275.3,242.9 L285.8,229.9 L282.8,217.9 L275.3,220.8 L261.9,213.6 L256.9,204.5 L212.5,191.2 L183.6,155.7 L181.4,159.5 L196.1,177.6 L188.3,174.1 L154.4,132.5 L153.6,111.5 L159.4,114.4 L158.9,109.3 L146.1,104.5 L127.5,85.1 L91.4,77.6 L78.6,82.1 L81.7,76.5 L60.0,90.7 L42.2,94.9 L63.9,82.9 L50.0,83.5 L38.6,76.0 L53.3,67.2 L33.1,64.8 L50.8,63.7 L36.7,57.6 L65.0,49.6 L120.8,56.3 L154.4,52.8 L197.5,60.3 L205.0,56.5 L233.1,60.5 L238.3,55.7 L231.9,53.1 L235.6,48.3 L248.6,54.7 Z", "M182.8,45.1 L199.4,48.8 L198.9,45.1 L204.2,45.1 L219.2,54.4 L177.5,55.5 L174.2,53.3 L187.8,52.3 L168.3,49.1 L182.8,45.1 Z", "M259.4,44.8 L299.4,49.1 L311.4,53.1 L313.9,55.5 L308.9,56.8 L328.1,61.6 L322.5,66.7 L311.1,63.2 L320.3,70.9 L308.9,70.1 L316.1,74.9 L284.2,68.8 L283.6,65.9 L294.4,65.3 L297.5,59.5 L280.6,52.8 L253.6,52.3 L249.4,47.5 L259.4,44.8 Z", "M221.1,43.2 L229.4,43.2 L231.4,48.8 L215.3,46.7 L221.1,43.2 Z", "M241.1,45.9 L235.0,47.7 L234.7,42.9 L248.6,42.9 L241.1,45.9 Z", "M165.3,49.6 L150.3,48.3 L155.8,43.5 L153.1,41.9 L173.3,42.1 L179.2,44.0 L165.3,49.6 Z", "M226.4,35.5 L227.2,40.0 L215.3,38.4 L226.4,35.5 Z", "M199.4,36.8 L204.7,40.0 L173.1,39.5 L199.4,36.8 Z", "M659.7,51.5 L643.3,49.3 L654.4,39.7 L691.4,36.0 L662.5,41.9 L653.9,46.9 L659.7,51.5 Z", "M236.9,34.4 L278.3,40.3 L243.3,40.5 L230.3,35.2 L236.9,34.4 Z", "M797.2,34.7 L816.9,37.9 L803.9,42.1 L852.8,43.7 L864.7,51.2 L888.6,49.3 L886.4,46.9 L890.3,45.9 L941.7,50.9 L946.9,54.9 L996.1,54.9 L1000.0,56.0 L1000.0,66.7 L992.8,67.7 L998.6,73.1 L973.1,80.3 L954.2,80.3 L950.0,84.8 L953.1,90.1 L935.6,104.0 L933.1,88.5 L956.9,73.1 L944.7,78.7 L935.3,76.3 L930.6,82.4 L895.0,82.7 L875.3,94.1 L888.6,95.5 L892.8,100.8 L880.3,119.7 L854.2,133.9 L858.6,146.4 L851.4,148.3 L848.1,134.4 L836.4,136.3 L837.8,130.9 L827.8,135.5 L830.3,140.3 L840.0,140.0 L831.1,146.9 L838.6,155.5 L838.1,164.8 L821.9,179.2 L794.2,187.2 L803.3,208.8 L792.2,217.1 L778.1,204.3 L775.6,215.5 L787.2,226.9 L789.4,236.5 L773.1,219.2 L770.0,194.9 L761.7,197.3 L753.9,179.2 L741.7,182.7 L723.1,197.6 L721.9,212.3 L715.3,218.7 L701.7,182.9 L695.8,184.3 L684.4,172.3 L659.4,171.5 L633.3,160.0 L643.9,176.0 L656.7,169.6 L666.1,180.5 L653.6,194.1 L620.8,206.4 L617.5,193.3 L597.2,161.6 L594.2,166.4 L590.0,160.3 L604.2,190.4 L618.6,208.8 L623.9,212.3 L641.9,208.0 L641.7,211.7 L635.0,225.9 L608.9,252.5 L613.3,279.2 L596.7,292.8 L598.6,304.3 L590.6,308.5 L589.4,316.8 L571.7,330.4 L551.1,330.9 L532.8,288.3 L538.1,268.5 L524.4,242.9 L527.2,231.7 L511.9,223.2 L475.0,227.2 L453.6,206.9 L452.8,181.6 L483.6,144.5 L526.4,140.3 L530.8,141.6 L528.6,149.9 L553.1,159.2 L559.7,152.5 L593.9,157.3 L600.6,142.1 L582.5,143.7 L572.8,134.7 L593.1,128.0 L615.8,128.0 L601.9,119.5 L608.6,113.9 L597.2,116.5 L600.8,119.7 L594.2,121.6 L585.3,115.7 L576.9,126.4 L580.0,130.4 L562.8,132.5 L566.7,139.5 L562.5,142.9 L553.9,128.3 L536.4,118.1 L535.0,122.4 L551.4,132.8 L546.9,132.3 L544.7,138.7 L524.7,121.6 L508.6,125.1 L494.2,142.1 L475.3,141.6 L473.9,125.3 L496.1,122.7 L496.7,117.3 L487.2,110.1 L495.6,110.4 L494.7,107.2 L522.5,97.3 L523.6,87.7 L529.4,86.1 L530.3,96.0 L554.7,94.9 L560.0,86.9 L566.9,88.0 L564.7,82.1 L580.8,80.0 L559.2,78.1 L559.7,71.5 L570.6,66.4 L561.7,64.8 L549.4,72.8 L547.5,76.5 L552.2,79.7 L544.2,90.4 L535.8,92.3 L528.9,81.3 L515.8,83.7 L513.9,74.7 L545.6,57.1 L568.1,50.7 L614.2,60.0 L606.7,64.0 L592.2,62.4 L602.8,69.9 L603.3,66.4 L621.9,63.7 L620.8,57.1 L628.6,57.9 L628.6,62.1 L649.2,56.3 L666.4,57.9 L668.3,53.6 L690.3,58.4 L685.3,50.7 L701.7,45.9 L699.4,49.6 L704.7,57.6 L701.1,63.5 L708.6,59.2 L703.1,49.6 L707.5,45.9 L709.2,49.9 L726.4,48.5 L723.6,43.7 L742.2,39.7 L797.2,34.7 Z", "M791.9,31.2 L776.1,32.3 L783.6,28.5 L791.9,31.2 Z", "M550.8,27.5 L559.7,29.3 L547.5,35.2 L528.9,27.5 L550.8,27.5 Z", "M777.5,29.6 L753.3,25.9 L766.4,23.2 L777.5,29.6 Z", "M258.3,27.5 L241.9,31.2 L231.4,26.1 L243.3,23.2 L258.3,27.5 Z", "M309.7,18.4 L328.1,20.3 L286.4,28.5 L290.6,30.7 L276.1,36.8 L251.4,36.0 L254.7,32.3 L263.9,33.3 L255.6,30.9 L263.6,28.5 L258.6,25.9 L272.8,25.3 L245.6,21.6 L309.7,18.4 Z", "M424.7,17.3 L442.2,19.5 L412.8,21.3 L466.1,23.2 L444.4,26.1 L450.8,26.4 L445.3,29.9 L448.6,34.7 L439.7,35.7 L446.1,41.9 L431.1,47.2 L439.4,51.5 L426.7,52.8 L438.1,53.1 L389.4,65.3 L379.4,79.7 L365.8,77.6 L356.7,70.4 L350.0,60.8 L358.6,53.6 L348.1,54.4 L357.2,51.7 L345.0,48.8 L348.1,46.4 L337.2,38.7 L296.4,32.0 L317.5,28.3 L311.1,26.4 L325.8,21.9 L424.7,17.3 Z"];

  const COUNTRY_COORDS = {
    'EE. UU.': [39, -98], 'Canadá': [56, -106], 'México': [23, -102], 'Argentina': [-38, -63], 'Brasil': [-14, -51],
    'Chile': [-33, -70], 'Colombia': [4, -74], 'Cuba': [21, -78], 'Perú': [-9, -75], 'Uruguay': [-33, -56],
    'España': [40, -3.7], 'Portugal': [39.5, -8], 'Francia': [46.5, 2.2], 'Reino Unido': [54, -2], 'Irlanda': [53, -8],
    'Italia': [42.8, 12.8], 'Alemania': [51, 10], 'RFA': [50.5, 8.5], 'RDA': [52, 13], 'Austria': [47.5, 14.5],
    'Suiza': [46.8, 8.2], 'Bélgica': [50.8, 4.5], 'Países Bajos': [52.2, 5.3], 'Dinamarca': [56, 10],
    'Suecia': [62, 15], 'Noruega': [62, 10], 'Finlandia': [64, 26], 'Islandia': [65, -18],
    'Polonia': [52, 19], 'Checoslovaquia': [49.8, 15.5], 'Chequia': [49.8, 15.5], 'Hungría': [47, 19.5],
    'Rumanía': [46, 25], 'Grecia': [39, 22], 'URSS': [58, 52], 'Rusia': [60, 88], 'Turquía': [39, 35],
    'Irán': [32, 53], 'Israel': [31.5, 34.8], 'Egipto': [26, 30], 'Marruecos': [32, -6], 'Sudáfrica': [-29, 24],
    'India': [21, 78], 'China': [35, 104], 'Hong Kong': [22.3, 114.2], 'Taiwán': [23.7, 121],
    'Japón': [36.2, 138.2], 'Corea del Sur': [36, 128], 'Tailandia': [15, 101], 'Vietnam': [16, 106],
    'Australia': [-25, 134], 'Nueva Zelanda': [-41, 174]
  };

  window.CinefinExplorer = {
    renderHub(view, ctx) {
      const { API, bindNav } = ctx;
      const en = API.state.lang === 'en';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:20px">
        <div>
          <div class="eyebrow">${en ? 'CINEPHILE EXPLORER' : 'EXPLORADOR CINÉFILO'}</div>
          <h1 style="margin:4px 0 6px">${en ? 'Explore your library' : 'Explorar tu filmoteca'}</h1>
          <div style="color:var(--text-sec);max-width:620px">${en ? 'Powered by your local incremental index for instant browsing across your entire collection.' : 'Impulsado por tu índice local incremental para recorrer toda tu colección al instante.'}</div>
        </div>
        <div class="insights-hub" style="padding:0;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr))">
          <button class="insight-tile" style="padding:24px" data-nav="sixdegrees"><div class="eyebrow">01 · ${en ? 'GRAPH' : 'GRAFO'}</div><strong style="font-size:20px">${en ? 'Six degrees of cinema' : 'Seis grados de cine'}</strong><span>${en ? 'Find the shortest chain of directors and actors between any two films.' : 'Encuentra la cadena más corta de directores e intérpretes entre dos películas.'}</span></button>
          <button class="insight-tile" style="padding:24px" data-nav="atlas"><div class="eyebrow">02 · ${en ? 'GEOGRAPHY' : 'GEOGRAFÍA'}</div><strong style="font-size:20px">${en ? 'Cinema Atlas & Passport' : 'Atlas y Pasaporte cinéfilo'}</strong><span>${en ? 'Interactive world map of your library, visited countries and pending ones.' : 'Mapa mundial real por país, países visitados y cinematografías pendientes.'}</span></button>
          <button class="insight-tile" style="padding:24px" data-nav="dna"><div class="eyebrow">03 · ${en ? 'PROFILE & SUMMARY' : 'PERFIL Y BALANCE'}</div><strong style="font-size:20px">${en ? 'Cinephile DNA & Summary' : 'ADN cinéfilo y Resumen'}</strong><span>${en ? 'All-time or yearly habits, favorite decades, classic ratio and blind spots.' : 'Hábitos por año o históricos, décadas favoritas, nota media y deudas pendientes.'}</span></button>
          <button class="insight-tile" style="padding:24px" data-nav="historytimeline"><div class="eyebrow">04 · ${en ? 'MUSEUM' : 'MUSEO'}</div><strong style="font-size:20px">${en ? 'History of cinema' : 'Historia del cine'}</strong><span>${en ? 'Horizontal timeline from 1895 to today with your progress by era.' : 'Recorrido cronológico de 1895 a hoy con tu progreso por épocas.'}</span></button>
        </div>
      </div>`;
      bindNav(view);
    },

    navHtml(prefix, ctx, showReindex = true) {
      const { API, T, esc } = ctx;
      const en = API.state.lang === 'en';
      const meta = API.insightsMeta?.() || {};
      const stamp = meta.lastSyncAt ? new Date(meta.lastSyncAt).toLocaleDateString(en ? 'en-US' : 'es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
      return `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn" id="${prefix}-back">← ${esc(T().back)}</button>
        <button class="btn" id="${prefix}-home">⌂ ${en ? 'Home' : 'Inicio'}</button>
        ${showReindex ? `<button class="btn" id="${prefix}-reindex" title="${en ? 'Rebuild local movie index' : 'Reindexar filmoteca local'}">↻ ${en ? 'Reindex' : 'Reindexar'}</button>` : ''}
        ${stamp ? `<span style="font-size:11px;color:var(--text-muted);margin-left:auto">${en ? 'Local index' : 'Índice local'}: ${esc(stamp)}</span>` : ''}
      </div>`;
    },

    renderError(view, title, msg, onRetry, ctx) {
      const { API, T, esc, goBack, goHome } = ctx;
      const en = API.state.lang === 'en';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:16px;max-width:680px">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <button class="btn" id="ex-err-back">← ${esc(T().back)}</button>
          <button class="btn" id="ex-err-home">⌂ ${en ? 'Home' : 'Inicio'}</button>
        </div>
        <div><div class="eyebrow">${en ? 'LOAD ERROR' : 'ERROR AL CARGAR'}</div><h1 style="margin:4px 0 0">${esc(title)}</h1></div>
        <div class="card-panel" style="display:flex;flex-direction:column;gap:12px">
          <div style="color:var(--text-sec)">${esc(msg || (en ? 'Could not load your movie library from Jellyfin.' : 'No se pudo cargar tu biblioteca de películas desde Jellyfin.'))}</div>
          <div><button class="btn primary" id="ex-err-retry">↻ ${esc(T().retry)}</button></div>
        </div>
      </div>`;
      document.getElementById('ex-err-back').onclick = goBack;
      document.getElementById('ex-err-home').onclick = goHome;
      document.getElementById('ex-err-retry').onclick = () => { API.clearInsightsCache(); onRetry(); };
    },

    async renderSixDegrees(view, ctx, forceFull = false) {
      const { API, T, esc, loaderHtml, bindNav, goBack, goHome, getRouteName, toast } = ctx;
      const en = API.state.lang === 'en';
      const title = en ? 'Six degrees of cinema' : 'Seis grados de cine';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;gap:10px;align-items:center"><button class="btn" id="sd-l-back">← ${esc(T().back)}</button><button class="btn" id="sd-l-home">⌂ ${en ? 'Home' : 'Inicio'}</button></div>
        <div class="eyebrow" id="sd-prog">${en ? 'INDEXING LIBRARY…' : 'INDEXANDO FILMOTECA…'}</div>
        <h1 style="margin:0">${esc(title)}</h1>
        ${loaderHtml(en ? 'Building connection graph…' : 'Construyendo grafo de conexiones…')}
      </div>`;
      document.getElementById('sd-l-back').onclick = goBack;
      document.getElementById('sd-l-home').onclick = goHome;

      let movies;
      try {
        movies = await API.getLibraryMoviesForInsights((done, total) => {
          const el = document.getElementById('sd-prog');
          if (el) el.textContent = `${en ? 'INDEXING LIBRARY…' : 'INDEXANDO FILMOTECA…'} ${done}${total > done ? ` / ${total}` : ''}`;
        }, { forceFull, onUpdated: () => { if (getRouteName() === 'sixdegrees') toast(en ? 'Library index updated' : 'Índice local actualizado'); } });
      } catch (e) {
        if (getRouteName() === 'sixdegrees') this.renderError(view, title, e?.message || String(e), () => this.renderSixDegrees(view, ctx, true), ctx);
        return;
      }
      if (getRouteName() !== 'sixdegrees') return;

      const peopleMissing = API.insightsPeopleMissing();
      const movieById = new Map(movies.map(m => [m.Id, m]));
      const personMeta = new Map();
      const adj = new Map();
      const addEdge = (a, b) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push(b); };
      const connectedMovies = [];
      movies.forEach(m => {
        const mKey = 'm:' + m.Id;
        let added = false;
        (m.People || []).slice(0, 14).forEach(p => {
          if (!p.Id || !p.Name) return;
          const pKey = 'p:' + p.Id;
          if (!personMeta.has(p.Id)) personMeta.set(p.Id, p);
          addEdge(mKey, pKey); addEdge(pKey, mKey);
          added = true;
        });
        if (added) connectedMovies.push(m);
      });

      if (!movies.length || connectedMovies.length < 2) {
        this.renderError(view, title, peopleMissing
          ? (en ? 'Your Jellyfin server could not return cast/director data for the full library.' : 'Tu servidor Jellyfin no pudo devolver los datos de reparto y dirección de toda la biblioteca.')
          : (en ? 'Not enough movies with cast/director metadata were found to build the graph.' : 'No hay suficientes películas con datos de reparto y dirección para construir el grafo.'),
          () => this.renderSixDegrees(view, ctx, true), ctx);
        return;
      }

      const sortedMovies = [...connectedMovies].sort((a, b) => (a.Name || '').localeCompare(b.Name || '', 'es'));
      const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

      const bfs = (startId, endId) => {
        if (!startId || !endId || startId === endId) return startId === endId ? ['m:' + startId] : null;
        const start = 'm:' + startId, goal = 'm:' + endId;
        const prev = new Map([[start, null]]);
        const q = [start];
        let head = 0;
        while (head < q.length && head < 150000) {
          const cur = q[head++];
          for (const nxt of (adj.get(cur) || [])) {
            if (prev.has(nxt)) continue;
            prev.set(nxt, cur);
            if (nxt === goal) {
              const path = [];
              for (let n = goal; n !== null; n = prev.get(n)) path.push(n);
              return path.reverse();
            }
            q.push(nxt);
          }
        }
        return null;
      };

      let selA = sortedMovies[0]?.Id || '', selB = sortedMovies[Math.min(1, sortedMovies.length - 1)]?.Id || '';
      let filterA = '', filterB = '';
      const pickRandomPair = () => {
        let fallbackA = selA, fallbackB = selB;
        for (let attempt = 0; attempt < 30; attempt++) {
          const i = Math.floor(Math.random() * connectedMovies.length);
          let j = Math.floor(Math.random() * connectedMovies.length);
          if (j === i) j = (i + 1) % connectedMovies.length;
          const aId = connectedMovies[i].Id, bId = connectedMovies[j].Id;
          if (attempt === 0) { fallbackA = aId; fallbackB = bId; }
          const p = bfs(aId, bId);
          if (p) {
            fallbackA = aId; fallbackB = bId;
            const deg = Math.floor((p.length - 1) / 2);
            if (deg >= 2 && deg <= 5) break;
          }
        }
        selA = fallbackA; selB = fallbackB;
        filterA = ''; filterB = '';
      };
      pickRandomPair();

      const buildOptions = (chosen, q) => {
        const nq = norm(q.trim());
        const filtered = nq ? sortedMovies.filter(m => norm(m.Name).includes(nq) || String(m.ProductionYear || '').includes(nq)) : sortedMovies;
        const list = filtered.some(m => m.Id === chosen) || !movieById.get(chosen) ? filtered : [movieById.get(chosen), ...filtered];
        return list.slice(0, 400).map(m => `<option value="${esc(m.Id)}" ${m.Id === chosen ? 'selected' : ''}>${esc(m.Name)}${m.ProductionYear ? ` (${m.ProductionYear})` : ''}</option>`).join('');
      };

      const paint = () => {
        const path = (selA && selB) ? bfs(selA, selB) : null;
        const degrees = path ? Math.floor((path.length - 1) / 2) : null;
        const chainHtml = path
          ? `<div class="eyebrow" style="color:var(--accent-focus);margin-bottom:6px">${degrees} ${degrees === 1 ? (en ? 'DEGREE' : 'GRADO') : (en ? 'DEGREES OF SEPARATION' : 'GRADOS DE SEPARACIÓN')}</div>
             <div class="deg-chain">${path.map((node, idx) => {
               const isMovie = node.startsWith('m:');
               const id = node.slice(2);
               let html = '';
               if (isMovie) {
                 const m = movieById.get(id);
                 const img = m ? API.primaryImg(m, 260) : '';
                 html = `<div class="deg-node" data-open-item="${esc(id)}" data-type="Movie">${img ? `<img src="${esc(img)}">` : ''}<div class="deg-name">${esc(m?.Name || id)}</div><div class="deg-sub">${esc(m?.ProductionYear || '')}</div></div>`;
               } else {
                 const p = personMeta.get(id);
                 const img = p ? API.personImg(p.Id, p.PrimaryImageTag) : '';
                 html = `<div class="deg-node person" data-open-person="${esc(id)}" data-person-name="${esc(p?.Name || '')}">${img ? `<img src="${esc(img)}">` : '<div style="font-size:28px;margin:20px 0">●</div>'}<div class="deg-name">${esc(p?.Name || id)}</div><div class="deg-sub">${esc(p?.Type === 'Director' ? (en ? 'Director' : 'Dirección') : (en ? 'Cast / Crew' : 'Intérprete / Eq.'))}</div></div>`;
               }
               return (idx > 0 ? `<div class="deg-arrow">→</div>` : '') + html;
             }).join('')}</div>`
          : `<div class="card-panel" style="color:var(--text-sec)">${en ? 'No direct connection found between these two titles inside your library.' : 'No se encontró conexión directa entre estos dos títulos dentro de tu biblioteca.'}</div>`;

        view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:18px">
          ${this.navHtml('sd', ctx, true)}
          <div><div class="eyebrow">${en ? 'LOCAL FILM GRAPH' : 'GRAFO DE TU FILMOTECA'} · ${connectedMovies.length} ${en ? 'FILMS' : 'PELÍCULAS'}</div><h1 style="margin:4px 0 0">${esc(title)}</h1></div>
          <div class="card-panel" style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end">
            <div class="field" style="flex:1;min-width:220px">
              <label>${en ? 'Origin film (A)' : 'Película A'}</label>
              <input id="sd-fa" class="input" placeholder="${en ? 'Filter title or year…' : 'Filtrar título o año…'}" value="${esc(filterA)}" style="margin-bottom:6px">
              <select id="sd-a" class="input">${buildOptions(selA, filterA)}</select>
            </div>
            <div class="field" style="flex:1;min-width:220px">
              <label>${en ? 'Target film (B)' : 'Película B'}</label>
              <input id="sd-fb" class="input" placeholder="${en ? 'Filter title or year…' : 'Filtrar título o año…'}" value="${esc(filterB)}" style="margin-bottom:6px">
              <select id="sd-b" class="input">${buildOptions(selB, filterB)}</select>
            </div>
            <button class="btn primary" id="sd-rand">🎲 ${en ? 'Random pair' : 'Al azar'}</button>
          </div>
          ${chainHtml}
        </div>`;
        bindNav(view);
        document.getElementById('sd-back').onclick = goBack;
        document.getElementById('sd-home').onclick = goHome;
        document.getElementById('sd-reindex').onclick = () => this.renderSixDegrees(view, ctx, true);
        document.getElementById('sd-fa').oninput = (e) => {
          filterA = e.target.value;
          document.getElementById('sd-a').innerHTML = buildOptions(selA, filterA);
        };
        document.getElementById('sd-fb').oninput = (e) => {
          filterB = e.target.value;
          document.getElementById('sd-b').innerHTML = buildOptions(selB, filterB);
        };
        document.getElementById('sd-a').onchange = (e) => { selA = e.target.value; paint(); };
        document.getElementById('sd-b').onchange = (e) => { selB = e.target.value; paint(); };
        document.getElementById('sd-rand').onclick = () => { pickRandomPair(); paint(); };
      };
      paint();
    },

    async renderAtlas(view, ctx, forceFull = false) {
      const { API, T, esc, loaderHtml, bindNav, posterCard, goBack, goHome, getRouteName } = ctx;
      const en = API.state.lang === 'en';
      const title = en ? 'Cinema Atlas' : 'Atlas cinéfilo';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;gap:10px;align-items:center"><button class="btn" id="at-l-back">← ${esc(T().back)}</button><button class="btn" id="at-l-home">⌂ ${en ? 'Home' : 'Inicio'}</button></div>
        <div class="eyebrow" id="at-prog">${en ? 'LOADING ATLAS…' : 'CARGANDO ATLAS…'}</div>
        <h1 style="margin:0">${esc(title)}</h1>
        ${loaderHtml(en ? 'Reading production countries…' : 'Leyendo países de producción…')}
      </div>`;
      document.getElementById('at-l-back').onclick = goBack;
      document.getElementById('at-l-home').onclick = goHome;

      let movies;
      try {
        movies = await API.getLibraryMoviesForInsights((done, total) => {
          const el = document.getElementById('at-prog');
          if (el) el.textContent = `${en ? 'LOADING ATLAS…' : 'CARGANDO ATLAS…'} ${done}${total > done ? ` / ${total}` : ''}`;
        }, { forceFull, onUpdated: () => { if (getRouteName() === 'atlas') this.renderAtlas(view, ctx); } });
      } catch (e) {
        if (getRouteName() === 'atlas') this.renderError(view, title, e?.message || String(e), () => this.renderAtlas(view, ctx, true), ctx);
        return;
      }
      if (getRouteName() !== 'atlas') return;

      const byCountry = new Map();
      movies.forEach(m => {
        const seen = new Set();
        (m.ProductionLocations || []).forEach(raw => {
          const c = API.countryEs(raw);
          if (!c || seen.has(c)) return;
          seen.add(c);
          if (!byCountry.has(c)) byCountry.set(c, { name: c, total: 0, watched: 0, items: [] });
          const row = byCountry.get(c);
          row.total++; if (m.UserData?.Played) row.watched++;
          row.items.push(m);
        });
      });
      const countries = [...byCountry.values()].sort((a, b) => b.total - a.total);
      const visited = countries.filter(c => c.watched > 0).length;
      let filterMode = 'all', selectedCountry = null;
      const proj = (lat, lon) => [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 480];

      const paint = () => {
        const list = filterMode === 'visited' ? countries.filter(c => c.watched > 0)
          : filterMode === 'pending' ? countries.filter(c => c.watched === 0)
          : countries;
        const selObj = selectedCountry ? byCountry.get(selectedCountry) : null;
        const pinsHtml = countries.filter(c => COUNTRY_COORDS[c.name]).map(c => {
          const [x, y] = proj(COUNTRY_COORDS[c.name][0], COUNTRY_COORDS[c.name][1]);
          const r = Math.min(20, Math.max(5, 4 + Math.sqrt(c.total) * 2.1));
          const fill = c.watched > 0 ? '#DEC08F' : 'rgba(196,162,111,0.38)';
          const stroke = selectedCountry === c.name ? '#FFF5DC' : '#060608';
          return `<g class="atlas-pin" data-country="${esc(c.name)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="0.88" stroke="${stroke}" stroke-width="${selectedCountry===c.name?2.5:1.2}"><title>${esc(c.name)}: ${c.watched}/${c.total}</title></circle></g>`;
        }).join('');

        view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:16px">
          ${this.navHtml('at', ctx, true)}
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px">
            <div><div class="eyebrow">${en ? 'CINEPHILE PASSPORT' : 'PASAPORTE CINÉFILO'}</div><h1 style="margin:4px 0 0">${esc(title)}</h1></div>
            <div class="rating-pill fa" style="font-size:14px;padding:8px 14px">✦ ${visited} / ${countries.length} ${en ? 'countries visited' : 'países visitados'} (${countries.length - visited} ${en ? 'pending' : 'pendientes'})</div>
          </div>
          <div class="atlas-wrap">
            <svg class="atlas-svg" viewBox="0 0 1000 480" xmlns="http://www.w3.org/2000/svg">
              ${[120,240,360].map(y => `<line x1="0" y1="${y}" x2="1000" y2="${y}" stroke="rgba(196,162,111,0.08)" stroke-dasharray="4 6"/>`).join('')}
              ${WORLD_LAND_PATHS.map(d => `<path d="${d}" fill="#14161D" stroke="rgba(196,162,111,0.28)" stroke-width="0.9"/>`).join('')}
              ${pinsHtml}
            </svg>
          </div>
          <div class="chips wrap">
            <button class="chip ${filterMode==='all'?'active':''}" data-atf="all">${en?'All':'Todos'} (${countries.length})</button>
            <button class="chip ${filterMode==='visited'?'active':''}" data-atf="visited">${en?'Visited':'Visitados'} (${visited})</button>
            <button class="chip ${filterMode==='pending'?'active':''}" data-atf="pending">${en?'Unvisited':'Sin visitar'} (${countries.length - visited})</button>
          </div>
          <div class="atlas-country-grid">
            ${list.length ? list.map(c => `<div class="atlas-card ${selectedCountry===c.name?'active':''} ${c.watched===0?'unvisited':''}" data-country="${esc(c.name)}">
              <div style="display:flex;justify-content:space-between;align-items:center"><strong>${esc(c.name)}</strong><span style="font-size:11px;color:var(--accent)">${c.watched}/${c.total}</span></div>
              <div class="dna-bar-track"><div class="dna-bar-fill" style="width:${Math.round((c.watched/c.total)*100)}%"></div></div>
            </div>`).join('') : `<div class="card-panel" style="grid-column:1/-1;color:var(--text-sec)">${countries.length === 0 ? (en ? 'No production countries were found in your movie metadata.' : 'No se encontraron países de producción en los metadatos de tus películas.') : (en ? 'No countries match this filter.' : 'Ningún país coincide con este filtro.')}</div>`}
          </div>
          ${selObj ? `<div style="margin-top:6px"><div class="eyebrow">${esc(selObj.name.toUpperCase())} · ${selObj.watched}/${selObj.total} ${en?'WATCHED':'VISTAS'}</div><div class="grid" style="padding:12px 0 0">${[...selObj.items].sort((a,b)=>(b.CommunityRating||0)-(a.CommunityRating||0)).map(posterCard).join('')}</div></div>` : ''}
        </div>`;
        bindNav(view);
        document.getElementById('at-back').onclick = goBack;
        document.getElementById('at-home').onclick = goHome;
        document.getElementById('at-reindex').onclick = () => this.renderAtlas(view, ctx, true);
        view.querySelectorAll('[data-atf]').forEach(b => b.onclick = () => { filterMode = b.dataset.atf; paint(); });
        view.querySelectorAll('[data-country]').forEach(el => el.onclick = () => { selectedCountry = selectedCountry === el.dataset.country ? null : el.dataset.country; paint(); });
      };
      paint();
    },

    // Unified Cinephile DNA & Year Summary (All time / Current year / Previous year)
    async renderDna(view, ctx, forceFull = false, initialPeriod = 'all') {
      const { API, T, esc, loaderHtml, bindNav, goBack, goHome, getRouteName } = ctx;
      const en = API.state.lang === 'en';
      const title = en ? 'Cinephile DNA & Summary' : 'ADN cinéfilo y Resumen';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;gap:10px;align-items:center"><button class="btn" id="dna-l-back">← ${esc(T().back)}</button><button class="btn" id="dna-l-home">⌂ ${en ? 'Home' : 'Inicio'}</button></div>
        <div class="eyebrow" id="dna-prog">${en ? 'ANALYZING HISTORY…' : 'ANALIZANDO TU HISTORIAL…'}</div>
        <h1 style="margin:0">${esc(title)}</h1>
        ${loaderHtml(en ? 'Calculating habits and blind spots…' : 'Calculando hábitos y deudas pendientes…')}
      </div>`;
      document.getElementById('dna-l-back').onclick = goBack;
      document.getElementById('dna-l-home').onclick = goHome;

      let movies;
      try {
        movies = await API.getLibraryMoviesForInsights((done, total) => {
          const el = document.getElementById('dna-prog');
          if (el) el.textContent = `${en ? 'ANALYZING HISTORY…' : 'ANALIZANDO TU HISTORIAL…'} ${done}${total > done ? ` / ${total}` : ''}`;
        }, { forceFull, onUpdated: () => { if (getRouteName() === 'dna' || getRouteName() === 'summary') this.renderDna(view, ctx, false, period); } });
      } catch (e) {
        if (getRouteName() === 'dna' || getRouteName() === 'summary') this.renderError(view, title, e?.message || String(e), () => this.renderDna(view, ctx, true, period), ctx);
        return;
      }
      if (getRouteName() !== 'dna' && getRouteName() !== 'summary') return;

      const peopleMissing = API.insightsPeopleMissing();
      const curYear = new Date().getFullYear();
      const prevYear = curYear - 1;
      let period = initialPeriod;

      const dirLibrary = new Map();
      movies.forEach(m => {
        (m.People || []).forEach(p => {
          if (p.Type === 'Director' && p.Id) {
            if (!dirLibrary.has(p.Id)) dirLibrary.set(p.Id, { id: p.Id, name: p.Name, total: 0, watched: 0 });
            const d = dirLibrary.get(p.Id); d.total++; if (m.UserData?.Played) d.watched++;
          }
        });
      });
      const blindSpots = [...dirLibrary.values()].filter(d => d.total >= 4 && d.watched === 0).sort((a, b) => b.total - a.total).slice(0, 14);

      const paint = () => {
        const allPlayed = movies.filter(m => m.UserData?.Played);
        const played = period === 'all' ? allPlayed : allPlayed.filter(m => (m.UserData?.LastPlayedDate || '').startsWith(`${period}-`));
        const totalHours = Math.round(played.reduce((a, m) => a + (m.RunTimeTicks || 0), 0) / 36000000000);
        const rated = played.filter(m => m.CommunityRating);
        const avgRating = rated.length ? (rated.reduce((a, m) => a + m.CommunityRating, 0) / rated.length).toFixed(2) : '—';
        const avgMins = played.length ? Math.round(played.reduce((a, m) => a + (m.RunTimeTicks || 0), 0) / 600000000 / played.length) : 0;
        const classicPct = played.length ? Math.round((played.filter(m => (m.ProductionYear || 9999) <= 1980).length / played.length) * 100) : 0;
        const countryCount = new Set(played.flatMap(m => (m.ProductionLocations || []).map(API.countryEs)).filter(Boolean)).size;

        const decMap = new Map(), dirPlayed = new Map(), actPlayed = new Map();
        played.forEach(m => {
          if (m.ProductionYear) { const d = `${Math.floor(m.ProductionYear / 10) * 10}s`; decMap.set(d, (decMap.get(d) || 0) + 1); }
          (m.People || []).forEach(p => {
            if (!p.Id) return;
            if (p.Type === 'Director') {
              if (!dirPlayed.has(p.Id)) dirPlayed.set(p.Id, { id: p.Id, name: p.Name, count: 0 });
              dirPlayed.get(p.Id).count++;
            } else if (p.Type === 'Actor') {
              if (!actPlayed.has(p.Id)) actPlayed.set(p.Id, { id: p.Id, name: p.Name, count: 0 });
              actPlayed.get(p.Id).count++;
            }
          });
        });
        const topDecades = [...decMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7);
        const maxDec = Math.max(1, ...topDecades.map(x => x[1]));
        const topDir = [...dirPlayed.values()].sort((a, b) => b.count - a.count)[0];
        const topActor = [...actPlayed.values()].sort((a, b) => b.count - a.count)[0];
        const periodLabel = period === 'all' ? (en ? 'ALL TIME' : 'HISTÓRICO') : String(period);

        view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:18px">
          ${this.navHtml('dna', ctx, true)}
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px">
            <div><div class="eyebrow">${periodLabel} · ${played.length} / ${movies.length} ${en ? 'FILMS WATCHED' : 'PELÍCULAS VISTAS'}</div><h1 style="margin:4px 0 0">${esc(title)}</h1></div>
            <div class="chips">
              <button class="chip ${period==='all'?'active':''}" data-dna-p="all">${en ? 'All time' : 'Todo'}</button>
              <button class="chip ${period===String(curYear)?'active':''}" data-dna-p="${curYear}">${curYear}</button>
              <button class="chip ${period===String(prevYear)?'active':''}" data-dna-p="${prevYear}">${prevYear}</button>
            </div>
          </div>
          <div class="dna-grid">
            <div class="dna-stat"><div class="eyebrow">${en ? 'HOURS WATCHED' : 'HORAS VISTAS'}</div><div class="val">${totalHours}h</div><div style="font-size:12px;color:var(--text-sec)">${en ? 'Avg' : 'Media'}: ${avgMins} min · ${countryCount} ${en ? 'countries' : 'países'}</div></div>
            <div class="dna-stat"><div class="eyebrow">${en ? 'AVG RATING' : 'NOTA MEDIA'}</div><div class="val">★ ${avgRating}</div><div style="font-size:12px;color:var(--text-sec)">${en ? 'Classics (≤1980)' : 'Clásicos (≤1980)'}: ${classicPct}%</div></div>
            <div class="dna-stat" ${topDir ? `data-open-person="${esc(topDir.id)}" data-person-name="${esc(topDir.name)}" style="cursor:pointer"` : ''}><div class="eyebrow">${en ? 'MOST WATCHED DIRECTOR' : 'DIRECTOR MÁS VISTO'}</div><div class="val" style="font-size:20px">${esc(topDir?.name || '—')}</div><div style="font-size:12px;color:var(--text-sec)">${topDir ? `${topDir.count} ${en?'films':'películas'}` : ''}</div></div>
            <div class="dna-stat" ${topActor ? `data-open-person="${esc(topActor.id)}" data-person-name="${esc(topActor.name)}" style="cursor:pointer"` : ''}><div class="eyebrow">${en ? 'MOST SEEN ACTOR' : 'INTÉRPRETE MÁS VISTO'}</div><div class="val" style="font-size:20px">${esc(topActor?.name || '—')}</div><div style="font-size:12px;color:var(--text-sec)">${topActor ? `${topActor.count} ${en?'appearances':'apariciones'}` : ''}</div></div>
          </div>
          <div class="card-panel" style="display:flex;flex-direction:column;gap:10px">
            <div class="eyebrow">${en ? 'FAVORITE DECADES' : 'DÉCADAS FAVORITAS'}</div>
            ${topDecades.map(([dec, cnt]) => `<div class="dna-bar-row"><span style="width:52px;font-weight:600">${esc(dec)}</span><div class="dna-bar-track"><div class="dna-bar-fill" style="width:${Math.round((cnt/maxDec)*100)}%"></div></div><span style="width:34px;text-align:right;color:var(--accent)">${cnt}</span></div>`).join('') || `<div style="color:var(--text-sec)">${period === 'all' ? (en?'No watched movies yet':'Aún sin películas vistas') : (en?`No movies dated in ${period} yet.`:`Sin películas registradas en ${period}.`)}</div>`}
          </div>
          <div class="card-panel" style="display:flex;flex-direction:column;gap:10px">
            <div class="eyebrow">${en ? 'BLIND SPOTS · 4+ FILMS, 0 WATCHED' : 'DEUDAS PENDIENTES · 4+ PELÍCULAS, 0 VISTAS'}</div>
            <div class="chips wrap">${peopleMissing
              ? `<span style="color:var(--text-sec)">${en ? 'Cast and director stats are unavailable on this server response.' : 'Los datos de dirección y reparto no estuvieron disponibles en la respuesta del servidor.'}</span>`
              : blindSpots.length ? blindSpots.map(d => `<button class="chip" data-open-person="${esc(d.id)}" data-person-name="${esc(d.name)}">${esc(d.name)} <span style="color:var(--accent)">(${d.total})</span></button>`).join('') : `<span style="color:var(--text-sec)">${en ? 'Impressive! No big blind spots found.' : '¡Impresionante! No tienes grandes directores sin estrenar.'}</span>`}</div>
          </div>
        </div>`;
        bindNav(view);
        document.getElementById('dna-back').onclick = goBack;
        document.getElementById('dna-home').onclick = goHome;
        document.getElementById('dna-reindex').onclick = () => this.renderDna(view, ctx, true, period);
        view.querySelectorAll('[data-dna-p]').forEach(b => b.onclick = () => { period = b.dataset.dnaP; paint(); });
      };
      paint();
    },

    async renderFilmHistory(view, ctx, forceFull = false) {
      const { API, T, esc, loaderHtml, bindNav, goBack, goHome, getRouteName } = ctx;
      const en = API.state.lang === 'en';
      const title = en ? 'History of cinema' : 'Historia del cine';
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;gap:10px;align-items:center"><button class="btn" id="fh-l-back">← ${esc(T().back)}</button><button class="btn" id="fh-l-home">⌂ ${en ? 'Home' : 'Inicio'}</button></div>
        <div class="eyebrow" id="fh-prog">${en ? 'BUILDING TIMELINE…' : 'PREPARANDO LÍNEA TEMPORAL…'}</div>
        <h1 style="margin:0">${esc(title)}</h1>
        ${loaderHtml(en ? 'Sorting movies by era…' : 'Ordenando películas por época…')}
      </div>`;
      document.getElementById('fh-l-back').onclick = goBack;
      document.getElementById('fh-l-home').onclick = goHome;

      let movies;
      try {
        movies = await API.getLibraryMoviesForInsights((done, total) => {
          const el = document.getElementById('fh-prog');
          if (el) el.textContent = `${en ? 'BUILDING TIMELINE…' : 'PREPARANDO LÍNEA TEMPORAL…'} ${done}${total > done ? ` / ${total}` : ''}`;
        }, { forceFull, onUpdated: () => { if (getRouteName() === 'historytimeline') this.renderFilmHistory(view, ctx); } });
      } catch (e) {
        if (getRouteName() === 'historytimeline') this.renderError(view, title, e?.message || String(e), () => this.renderFilmHistory(view, ctx, true), ctx);
        return;
      }
      if (getRouteName() !== 'historytimeline') return;

      const eras = [
        { yrs: '1895–1929', min: 1895, max: 1929, t: en ? 'Origins & Silent Era' : 'Orígenes y Cine Mudo', sub: en ? 'Pure visual grammar before sound' : 'La gramática pura de la imagen antes del sonoro' },
        { yrs: '1930–1949', min: 1930, max: 1949, t: en ? 'Golden Age & Classics' : 'Época Dorada y Clásico', sub: en ? 'Studio system, noir and poetic realism' : 'Grandes estudios, cine negro y realismo poético' },
        { yrs: '1950–1959', min: 1950, max: 1959, t: en ? 'Neorealism & Modernity' : 'Neorrealismo y Modernidad', sub: en ? 'Out on the streets, new masters emerge' : 'La cámara sale a la calle y nacen nuevos autores' },
        { yrs: '1960–1969', min: 1960, max: 1969, t: en ? 'Nouvelle Vague & New Waves' : 'Nouvelle Vague y Nuevos Cines', sub: en ? 'Rupture, freedom and global revolution' : 'Ruptura formal, frescura y revolución global' },
        { yrs: '1970–1979', min: 1970, max: 1979, t: en ? 'New Hollywood & Auteurs' : 'Nuevo Hollywood y Autoría', sub: en ? 'Personal epics and dark masterpieces' : 'Obras personales, crudeza y obras maestras' },
        { yrs: '1980–1999', min: 1980, max: 1999, t: en ? 'End of Century & Global' : 'Fin de Siglo y Cine Global', sub: en ? 'Indie boom, Asia and postmodernism' : 'Auge independiente, cine asiático y posmodernidad' },
        { yrs: '2000–2099', min: 2000, max: 2099, t: en ? '21st Century' : 'Siglo XXI y Contemporáneo', sub: en ? 'Digital cinema and new voices' : 'Era digital, festivales y nuevas miradas' }
      ];
      view.innerHTML = `<div class="page-pad" style="display:flex;flex-direction:column;gap:12px">
        ${this.navHtml('fh', ctx, true)}
        <div><div class="eyebrow">1895 → ${new Date().getFullYear()} · ${movies.length} ${en ? 'FILMS' : 'PELÍCULAS'}</div><h1 style="margin:4px 0 0">${esc(title)}</h1></div>
      </div>
      ${movies.length ? `<div class="timeline-scroll">${eras.map(e => {
        const list = movies.filter(m => (m.ProductionYear || 0) >= e.min && (m.ProductionYear || 0) <= e.max);
        const watched = list.filter(m => m.UserData?.Played).length;
        const top = [...list].sort((a, b) => (b.CommunityRating || 0) - (a.CommunityRating || 0)).slice(0, 6);
        const pct = list.length ? Math.round((watched / list.length) * 100) : 0;
        return `<div class="era-panel">
          <div class="era-years">${esc(e.yrs)}</div>
          <h3 style="margin:0">${esc(e.t)}</h3>
          <div style="font-size:12px;color:var(--text-sec)">${esc(e.sub)}</div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--accent)"><span>${watched}/${list.length} ${en?'watched':'vistas'}</span><span>${pct}%</span></div>
          <div class="dna-bar-track"><div class="dna-bar-fill" style="width:${pct}%"></div></div>
          <div class="era-posters">${top.map(m => {
            const img = API.primaryImg(m, 220);
            return `<div class="era-poster" data-open-item="${esc(m.Id)}" data-type="Movie">${img ? `<img loading="lazy" src="${esc(img)}">` : ''}<div class="cap">${esc(m.Name)}</div></div>`;
          }).join('')}</div>
        </div>`;
      }).join('')}</div>` : `<div class="page-pad"><div class="card-panel" style="color:var(--text-sec)">${en ? 'No movies found in your library.' : 'No se encontraron películas en tu biblioteca.'}</div></div>`}`;
      bindNav(view);
      document.getElementById('fh-back').onclick = goBack;
      document.getElementById('fh-home').onclick = goHome;
      document.getElementById('fh-reindex').onclick = () => this.renderFilmHistory(view, ctx, true);
    }
  };
})();
