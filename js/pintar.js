/*
  Construye la página a partir de datos/contenido.js.
  No hace falta tocar este archivo para cambiar textos.
  Diseño: «De la caverna a la luz» (de la noche al papel).
*/
(function () {
  "use strict";

  var D = window.BANANAS;
  if (!D) {
    document.getElementById("inicio").innerHTML =
      '<p class="error-datos">No se pudo leer <code>datos/contenido.js</code>. Revisa que no falte una coma o unas comillas.</p>';
    return;
  }

  // ============================================================
  // Utilidades
  // ============================================================

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Windows no dibuja emojis de banderas: se sustituye 🇨🇴 por una bandera en SVG.
  var BANDERA_CO =
    '<svg class="bandera" viewBox="0 0 3 2" role="img" aria-label="Colombia">' +
    '<rect width="3" height="1" fill="#FCD116"/><rect y="1" width="3" height=".5" fill="#003893"/>' +
    '<rect y="1.5" width="3" height=".5" fill="#CE1126"/></svg>';

  // Texto de los datos → HTML seguro:
  // escapa, resalta [FALTA: …], cambia banderas y muestra los #canales como en Discord.
  function t(s) {
    return esc(s)
      .replace(/\[FALTA:([^\]]*)\]/g, function (_, x) {
        return '<mark class="falta">[FALTA:' + x + "]</mark>";
      })
      .replace(/(^|[\s(«])#([a-z0-9áéíóúñü-]+)/gi, function (_, antes, canal) {
        return antes + '<span class="canal">#' + canal + "</span>";
      })
      .replace(/🇨🇴/g, BANDERA_CO);
  }

  // Anillo pequeño de 8 asientos con N encendidos: marcador de sección.
  function miniCirculo(n) {
    var h = "";
    for (var j = 0; j < 8; j++) {
      var b = -Math.PI / 2 + (j * 2 * Math.PI) / 8;
      h += '<circle cx="' + (20 + 14 * Math.cos(b)).toFixed(2) + '" cy="' + (20 + 14 * Math.sin(b)).toFixed(2) +
        '" r="3.2" class="' + (j < n ? "on" : "off") + '"/>';
    }
    return '<svg class="mini-circulo" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' + h + "</svg>";
  }

  // Cabecera de sección: marcador (anillo + etiqueta) o «Volver», título-pregunta y entradilla.
  // num = número de sección; null = vista aparte.
  function cab(id, num, etiqueta, titulo, entradilla) {
    var arriba = num
      ? '<p class="marcador"><span>' + t(etiqueta) + "</span></p>"
      : '<p class="volver"><a href="#inicio" data-volver><span aria-hidden="true">←</span> Volver a la página principal</a></p>' +
        '<p class="marcador"><span>' + t(etiqueta) + "</span></p>";
    return (
      '<header class="seccion__cabecera">' + arriba +
      '<h2 id="titulo-' + id + '" tabindex="-1" data-etiqueta="' + esc(etiqueta) + '">' + t(titulo) + "</h2>" +
      (entradilla ? '<p class="entradilla">' + t(entradilla) + "</p>" : "") +
      "</header>"
    );
  }

  function enlaceExterno(url, texto, clase) {
    return '<a' + (clase ? ' class="' + clase + '"' : "") + ' href="' + esc(url) +
      '" rel="noopener" target="_blank">' + texto +
      '<span class="sr"> (se abre en una pestaña nueva)</span></a>';
  }

  function botonDiscord(texto, clase) {
    if (D.enlaces.discord) return enlaceExterno(D.enlaces.discord, esc(texto), clase || "boton");
    return '<span class="boton boton--inactivo">' + esc(texto) +
      ' <mark class="falta">[FALTA: enlace de invitación permanente al Discord]</mark></span>';
  }

  function set(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }
  function envolver(html) { return '<div class="envoltura">' + html + "</div>"; }
  function lista(items, clase) {
    return "<ol" + (clase ? ' class="' + clase + '"' : "") + ">" +
      items.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ol>";
  }

  var html;

  // ============================================================
  // Cabecera: botón de entrada
  // ============================================================

  set("cabecera-entrar", D.enlaces.discord
    ? enlaceExterno(D.enlaces.discord, "Pedir entrada", "cabecera__entrar")
    : "");

  // ============================================================
  // Portada
  // ============================================================

  var P = D.portada;

  // La pregunta, con la palabra destacada en amarillo.
  var pregunta = t(P.pregunta);
  if (P.destacar) pregunta = pregunta.replace(esc(P.destacar), "<em>" + esc(P.destacar) + "</em>");

  // El Círculo de Sabios: anillo de 12 asientos; uno levanta la mano para pedir la palabra.
  var asientos = "", n = 12, cx = 200, cy = 200, r = 160;
  asientos += '<circle cx="200" cy="200" r="' + r + '" class="anillo"/>';
  asientos += '<circle cx="200" cy="200" r="108" class="escenario"/>';
  for (var i = 0; i < n; i++) {
    var a = -Math.PI / 2 + (i * 2 * Math.PI) / n + Math.PI / n;
    var x = (cx + r * Math.cos(a)).toFixed(1), y = (cy + r * Math.sin(a)).toFixed(1);
    if (i === 1) {
      var hx = (cx + (r + 34) * Math.cos(a)).toFixed(1), hy = (cy + (r + 34) * Math.sin(a)).toFixed(1);
      asientos += '<line x1="' + x + '" y1="' + y + '" x2="' + hx + '" y2="' + hy + '" class="brazo"/>' +
        '<circle cx="' + hx + '" cy="' + hy + '" r="7" class="mano"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="22" class="halo"/>';
    }
    asientos += '<circle cx="' + x + '" cy="' + y + '" r="13" class="asiento' + (i === 1 ? " asiento--encendido" : "") + '"/>';
  }

  // El profesor Banana: personaje del escenario, en estilo de dibujo animado retro.
  asientos += '<g class="profe" transform="translate(200 203) scale(0.88) translate(-200 -200)" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M194 278 C192 287 189 293 186 300" fill="none"/><path d="M206 280 C209 288 212 294 216 300" fill="none"/><path d="M176 303 C176 296 186 295 190 300 C192 304 186 306 176 303 Z" fill="#1A1A1A"/><path d="M226 303 C226 296 216 295 212 300 C210 304 216 306 226 303 Z" fill="#1A1A1A"/><path d="M211 124 C266 144 276 229 221 284 C211 296 192 296 186 286 C208 239 204 169 196 129 Z" fill="#DFA42F" stroke="none"/><path d="M206 119 C262 140 272 225 216 280 C206 292 187 292 181 282 C204 235 200 165 192 125 Z" fill="#F2C12E"/><defs><pattern id="trama" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.05" fill="#C98A22" stroke="none"/></pattern></defs><path d="M193 128 C201 168 205 236 184 279 C207 246 213 172 201 124 Z" fill="url(#trama)" stroke="none"/><path d="M234 142 C253 166 257 207 245 236" fill="none" stroke="#FBF7EC" stroke-width="4"/><path d="M190 124 L192 109 L222 113 L220 128 Z" fill="#1A1A1A"/><path d="M166 107 L206 93 L246 108 L206 122 Z" fill="#1A1A1A"/><path d="M206 107 L241 110 L244 131" fill="none" stroke="#F2C12E" stroke-width="2.5"/><path d="M240 130 L248 130 L247 143 L241 143 Z" fill="#F2C12E" stroke-width="1.5"/><circle cx="206" cy="107" r="2.6" fill="#F2C12E" stroke="none"/><circle cx="211" cy="172" r="9.5" fill="#FBF7EC"/><circle cx="236" cy="176" r="9.5" fill="#FBF7EC"/><path d="M220.5 173 Q223.5 169 226.5 174" fill="none" stroke-width="2.5"/><ellipse cx="213" cy="173.5" rx="2.6" ry="3.6" fill="#1A1A1A" stroke="none"/><ellipse cx="238" cy="177.5" rx="2.6" ry="3.6" fill="#1A1A1A" stroke="none"/><path d="M214 199 Q224 208 234 200" fill="none" stroke-width="2.5"/><circle cx="241" cy="195" r="4" fill="#E9965E" stroke="none" opacity=".7"/><path d="M198 222 C187 227 181 235 177 243" fill="none" stroke-width="2.5"/><g transform="rotate(-14 165 250)"><rect x="148" y="240" width="32" height="23" fill="#7A3E10"/><rect x="151.5" y="243.5" width="25" height="16" fill="none" stroke="#F2C12E" stroke-width="1.5"/><path d="M148 263 L180 263" stroke="#FBF7EC" stroke-width="2"/></g><circle cx="177" cy="244" r="5.5" fill="#FFFFFF"/><path d="M249 216 C262 210 269 198 271 183" fill="none" stroke-width="2.5"/><circle cx="271.5" cy="178" r="5.5" fill="#FFFFFF"/></g>';

  set("inicio",
    '<div class="portada__interior">' +
      '<div class="portada__texto">' +
        '<p class="antetitulo">' + t(P.antetitulo) + "</p>" +
        '<h1 id="titulo-portada" class="sr">Bananas Circle</h1>' +
        '<p class="portada__pregunta">' + pregunta + "</p>" +
        '<p class="portada__proposito">' + t(P.proposito) + "</p>" +
        '<div class="acciones">' + botonDiscord(P.botonPrincipal) + "</div>" +
      "</div>" +
      '<div class="circulo">' +
        '<div class="circulo__anillo">' +
          '<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">' + asientos + "</svg>" +
        "</div>" +
      "</div>" +
    "</div>"
  );

  // ============================================================
  // Franjas de frase (papel)
  // ============================================================

  ["frase-1", "frase-2"].forEach(function (id, k) {
    var F = (D.frases || [])[k];
    var el = document.getElementById(id);
    if (!F || !el) { if (el) el.remove(); return; }
    var cita = t(F.cita);
    // La comilla inicial cuelga fuera del margen, en amarillo.
    if (cita.charAt(0) === "«") cita = '<span class="comilla">«</span>' + cita.slice(1);
    set(id,
      '<div class="frase__interior">' +
        '<p class="frase__origen">' + t(F.origen) + "</p>" +
        '<blockquote class="frase__cita"><p>' + cita + "</p></blockquote>" +
        (F.sigue ? '<p class="frase__sigue">' + t(F.sigue) + "</p>" : "") +
        '<p class="frase__pie"><span class="canal">#reglas</span><a href="#reglas">Leer las reglas completas <span aria-hidden="true">→</span></a></p>' +
      "</div>"
    );
  });

  // ============================================================
  // ¿Es para ti?
  // ============================================================

  // Las bananas del sí y del no, en el mismo estilo retro que la de la portada.
  var monoSi = '<svg class="prueba__mono" viewBox="148 98 146 214" width="73" height="107" aria-hidden="true" focusable="false"><defs><pattern id="trama-si" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.05" fill="#C98A22" stroke="none"/></pattern></defs><g stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M194 278 C192 287 189 293 186 300" fill="none"/><path d="M206 280 C209 288 212 294 216 300" fill="none"/><path d="M176 303 C176 296 186 295 190 300 C192 304 186 306 176 303 Z" fill="#1A1A1A"/><path d="M226 303 C226 296 216 295 212 300 C210 304 216 306 226 303 Z" fill="#1A1A1A"/><path d="M211 124 C266 144 276 229 221 284 C211 296 192 296 186 286 C208 239 204 169 196 129 Z" fill="#DFA42F" stroke="none"/><path d="M206 119 C262 140 272 225 216 280 C206 292 187 292 181 282 C204 235 200 165 192 125 Z" fill="#F2C12E"/><path d="M193 128 C201 168 205 236 184 279 C207 246 213 172 201 124 Z" fill="url(#trama-si)" stroke="none"/><path d="M234 142 C253 166 257 207 245 236" fill="none" stroke="#FBF7EC" stroke-width="4"/><path d="M193 124 C191 117 190 112 191 106 L199 105 C200 111 202 116 206 120 Z" fill="#5A3416"/><path d="M205 175 Q211 167 217 175" fill="none"/><path d="M230 179 Q236 171 242 179" fill="none"/><path d="M211 195 Q225 214 239 197 Q225 204 211 195 Z" fill="#1A1A1A" stroke-width="2.5"/><circle cx="243" cy="192" r="4" fill="#E9965E" stroke="none" opacity=".7"/><path d="M199 216 C186 214 177 206 172 197" fill="none" stroke-width="2.5"/><path d="M165.5 192 C164 184 165.5 177 170 177 C174.5 177 176 184 174.5 192 Z" fill="#FFFFFF" stroke-width="2.5"/><rect x="161" y="189" width="18" height="15" rx="6" fill="#FFFFFF" stroke-width="2.5"/><path d="M163 196 L172 196 M163 200 L172 200" fill="none" stroke-width="1.5"/><path d="M251 222 C266 227 267 242 251 248" fill="none" stroke-width="2.5"/><path d="M166 150 L158 145 M170 138 L166 129 M180 133 L180 123" fill="none" stroke-width="2.2"/></g></svg>';
  var monoNo = '<svg class="prueba__mono" viewBox="148 98 146 214" width="73" height="107" aria-hidden="true" focusable="false"><defs><pattern id="trama-no" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.05" fill="#C98A22" stroke="none"/></pattern></defs><g stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M194 278 C192 287 189 293 186 300" fill="none"/><path d="M206 280 C209 288 212 294 216 300" fill="none"/><path d="M176 303 C176 296 186 295 190 300 C192 304 186 306 176 303 Z" fill="#1A1A1A"/><path d="M226 303 C226 296 216 295 212 300 C210 304 216 306 226 303 Z" fill="#1A1A1A"/><path d="M211 124 C266 144 276 229 221 284 C211 296 192 296 186 286 C208 239 204 169 196 129 Z" fill="#DFA42F" stroke="none"/><path d="M206 119 C262 140 272 225 216 280 C206 292 187 292 181 282 C204 235 200 165 192 125 Z" fill="#F2C12E"/><path d="M193 128 C201 168 205 236 184 279 C207 246 213 172 201 124 Z" fill="url(#trama-no)" stroke="none"/><path d="M193 124 C191 117 190 112 191 106 L199 105 C200 111 202 116 206 120 Z" fill="#5A3416"/><g fill="#7A3E10" stroke="none"><circle cx="238" cy="148" r="2.8"/><circle cx="229" cy="238" r="3.4"/><circle cx="216" cy="256" r="2.3"/><circle cx="244" cy="226" r="2"/><circle cx="214" cy="140" r="1.8"/></g><path d="M203 162 L218 168" fill="none"/><path d="M230 171 L245 166" fill="none"/><circle cx="211" cy="175" r="3" fill="#1A1A1A" stroke="none"/><circle cx="237" cy="178" r="3" fill="#1A1A1A" stroke="none"/><ellipse cx="225" cy="200" rx="6.5" ry="7" fill="#1A1A1A" stroke-width="2"/><path d="M233 196 L263 181 L263 221 L233 206 Z" fill="#FBF7EC"/><path d="M229 196 L234 196 L234 206 L229 206 Z" fill="#1A1A1A"/><path d="M263 181 L263 221" fill="none"/><path d="M247 211 L249 222" fill="none" stroke-width="2.5"/><path d="M251 240 C259 236 257 228 250 224" fill="none" stroke-width="2.5"/><circle cx="249" cy="223" r="5.5" fill="#FFFFFF" stroke-width="2.5"/><path d="M199 222 C185 226 184 241 197 247" fill="none" stroke-width="2.5"/><path d="M270 188 L281 182 M271 201 L284 201 M270 214 L281 220" fill="none" stroke-width="2.2"/></g></svg>';

  var T = D.paraTi, C = D.contrato;
  html = cab("para-ti", 1, T.etiqueta, T.titulo, T.entradilla);
  html +=
    '<div class="prueba">' +
      '<div class="prueba__col prueba__col--si"><div class="prueba__cabeza"><h3>Probablemente sí, si…</h3>' + monoSi + "</div><ul>" +
        T.si.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="prueba__col prueba__col--no"><div class="prueba__cabeza"><h3>Probablemente no, si…</h3>' + monoNo + "</div><ul>" +
        T.no.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>" +
    "</div>" +
    '<p class="como-entrar"><strong>Cómo se entra.</strong> ' + t(T.comoEntrar) + "</p>";

  html +=
    '<div class="pasos">' +
      '<h3 class="subetiqueta" id="titulo-pasos">' + t(C.primerosPasos.titulo) + "</h3>" +
      lista(C.primerosPasos.pasos, "pasos__lista") +
    "</div>";

  // Índice: el resto de la página se abre desde aquí, cada parte en su vista.
  var mostrarObrasIndice = D.enObras.mostrarBot || D.enObras.mostrarFamily;
  var partes = [
    ["origen", D.origen], ["preguntas", D.preguntas], ["recorrido", D.recorrido], ["ciclo", D.ciclo], ["temas", D.temas],
    ["reglas", D.contrato], ["herramientas", D.herramientas], ["fuentes", D.fuentes]
  ];
  if (mostrarObrasIndice) partes.push(["en-obras", D.enObras]);
  html +=
    '<nav class="indice" aria-labelledby="titulo-indice">' +
      '<h3 class="subetiqueta" id="titulo-indice">Sigue leyendo</h3>' +
      "<ul>" + partes.map(function (p) {
        return '<li><a href="#' + p[0] + '">' +
          '<span class="indice__etiqueta">' + t(p[1].etiqueta) + "</span>" +
          '<span class="indice__titulo">' + t(p[1].titulo) + ' <span aria-hidden="true">→</span></span>' +
        "</a></li>";
      }).join("") + "</ul>" +
    "</nav>";
  set("para-ti", envolver(html));

  // ============================================================
  // Vista: el origen
  // ============================================================

  var OR = D.origen;
  html = cab("origen", null, OR.etiqueta, OR.titulo, OR.entradilla);
  // Ilustración de Urabá: mata de banano, sol, golfo y un sello de correo.
  var ilustracionUraba = '<svg class="uraba" viewBox="0 0 400 460" aria-hidden="true" focusable="false"><defs><clipPath id="uraba-sol"><circle cx="262" cy="165" r="88"/></clipPath><clipPath id="uraba-mar"><rect x="0" y="372" width="400" height="88"/></clipPath><pattern id="uraba-trama" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#3F5A26"/></pattern><path id="uraba-arco" d="M30 80 A44 44 0 1 1 118 80 A44 44 0 1 1 30 80"/></defs><g stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g class="rayos" stroke="#DFA42F" stroke-width="3.5"><path d="M262 57 L262 39 M262 273 L262 291 M154 165 L136 165 M370 165 L388 165 M186 89 L173 76 M338 241 L351 254 M186 241 L173 254 M338 89 L351 76 M220 65 L213 48 M304 265 L311 282 M162 123 L145 116 M362 207 L379 214 M162 207 L145 214 M362 123 L379 116 M220 265 L213 282 M304 65 L311 48"/></g><circle cx="262" cy="165" r="88" fill="#F2C12E"/><g clip-path="url(#uraba-sol)" fill="#FFFFFF" stroke="none"><rect x="160" y="190" width="210" height="5"/><rect x="160" y="206" width="210" height="7"/><rect x="160" y="223" width="210" height="9"/><rect x="160" y="241" width="210" height="12"/></g><circle cx="262" cy="165" r="88" fill="none"/><rect x="150" y="372" width="260" height="90" fill="#FBF7EC" stroke="none"/><path d="M150 372 L400 372" fill="none"/><g clip-path="url(#uraba-mar)"><g class="olas" fill="none" stroke-width="2.5"><path d="M180 392 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/><path d="M200 412 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/><path d="M188 432 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/></g></g><path d="M-5 352 C60 334 140 336 200 352 C232 361 246 380 250 465 L-5 465 Z" fill="#6E8F3E"/><path d="M-5 352 C60 334 140 336 200 352 C232 361 246 380 250 465 L-5 465 Z" fill="url(#uraba-trama)" stroke="none" opacity=".55"/><path d="M110 354 C111 300 113 252 118 208 L136 208 C140 252 142 300 144 354 Z" fill="#9C8A4A"/><path d="M119 230 C126 232 132 232 137 229 M118 262 C126 265 134 265 140 262 M116 296 C126 299 135 299 142 296 M114 328 C126 331 136 331 143 328" fill="none" stroke-width="2"/><path d="M134 214 C150 226 156 240 154 258" fill="none" stroke-width="3"/><g fill="#E7CF3A" stroke-width="2.2"><ellipse cx="143" cy="250" rx="4.5" ry="11" transform="rotate(25 143 250)"/><ellipse cx="152" cy="247" rx="4.5" ry="11"/><ellipse cx="161" cy="250" rx="4.5" ry="11" transform="rotate(-25 161 250)"/><ellipse cx="144" cy="272" rx="4.5" ry="11" transform="rotate(25 144 272)"/><ellipse cx="153" cy="269" rx="4.5" ry="11"/><ellipse cx="162" cy="272" rx="4.5" ry="11" transform="rotate(-25 162 272)"/><ellipse cx="146" cy="293" rx="4.2" ry="10" transform="rotate(25 146 293)"/><ellipse cx="154" cy="291" rx="4.2" ry="10"/><ellipse cx="162" cy="293" rx="4.2" ry="10" transform="rotate(-25 162 293)"/></g><path d="M154 304 C147 312 147 326 154 334 C161 326 161 312 154 304 Z" fill="#7A3E10"/><g class="hojas" fill="#6E8F3E"><path d="M127 210 C150 150 205 118 268 120 C232 150 190 182 127 210 Z"/><path d="M127 210 C178 140 205 140 268 120" fill="none" stroke-width="2"/><path d="M127 210 C102 152 58 124 8 130 C38 162 80 190 127 210 Z"/><path d="M127 210 C92 152 55 138 8 130" fill="none" stroke-width="2"/><path d="M127 210 C112 150 125 92 162 52 C163 105 150 160 127 210 Z"/><path d="M127 210 C128 150 140 100 162 52" fill="none" stroke-width="2"/><path d="M127 210 C176 196 222 216 250 258 C204 252 166 236 127 210 Z"/><path d="M127 210 C180 214 220 232 250 258" fill="none" stroke-width="2"/><path d="M127 210 C82 200 38 220 10 262 C54 254 92 238 127 210 Z"/><path d="M127 210 C80 216 40 236 10 262" fill="none" stroke-width="2"/><path d="M200 146 L214 132 M226 135 L238 125 M60 141 L46 131 M86 158 L74 146 M148 112 L158 106 M205 233 L216 244 M50 233 L40 244" fill="none" stroke="#FFFFFF" stroke-width="2.5"/></g><g transform="rotate(-12 74 80)"><circle cx="74" cy="80" r="52" fill="#FFFFFF" stroke-width="2.5"/><circle cx="74" cy="80" r="45" fill="none" stroke-width="1.2" stroke-dasharray="3 3"/><text font-family="Figtree, sans-serif" font-size="11" font-weight="700" letter-spacing="1.5" fill="#1A1A1A" stroke="none"><textPath href="#uraba-arco" startOffset="2%">URABÁ · ANTIOQUIA · URABÁ · ANTIOQUIA ·</textPath></text><path d="M62 92 C76 88 86 76 88 62 C92 70 92 82 84 92 C78 98 68 99 62 92 Z" fill="#F2C12E" stroke-width="2"/><path d="M86 62 L89 57" fill="none" stroke-width="2.5" stroke="#5A3416"/></g></g></svg>';
  html += '<div class="origen-grid">' +
    '<div class="origen">' +
      OR.parrafos.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") +
      (OR.firma ? '<p class="origen__firma">' + t(OR.firma) + "</p>" : "") +
    "</div>" +
    '<div class="origen__ilustracion">' + ilustracionUraba + "</div>" +
  "</div>";
  set("origen", envolver(html));

  // ============================================================
  // Vista: herramientas para argumentar
  // ============================================================

  var HR = D.herramientas;
  if (HR) {
    html = cab("herramientas", null, HR.etiqueta, HR.titulo, HR.entradilla);
    html += '<section class="herr herr--argumento" aria-labelledby="herr-argumento">' +
      '<h3 class="herr__titulo" id="herr-argumento">' + t(HR.argumento.titulo) + "</h3>" +
      '<ol class="herr__pasos">' + HR.argumento.pasos.map(function (p) {
        return "<li><strong>" + t(p.nombre) + "</strong><p>" + t(p.texto) + "</p></li>";
      }).join("") + "</ol>" +
      (HR.argumento.cierre ? '<p class="herr__cierre">' + t(HR.argumento.cierre) + "</p>" : "") +
    "</section>";
    html += '<section class="herr herr--citar" aria-labelledby="herr-citar">' +
      '<h3 class="herr__titulo" id="herr-citar">' + t(HR.citar.titulo) + "</h3>" +
      '<div class="herr__citar">' +
        '<ul class="herr__puntos">' + HR.citar.puntos.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>" +
        '<p class="herr__plantilla"><span class="herr__rotulo">Plantilla</span>' + t(HR.citar.plantilla) + "</p>" +
      "</div>" +
      (HR.citar.nota ? '<p class="herr__nota">' + t(HR.citar.nota) + "</p>" : "") +
    "</section>";
    html += '<section class="herr herr--falacias" aria-labelledby="herr-falacias">' +
      '<h3 class="herr__titulo" id="herr-falacias">' + t(HR.falacias.titulo) + "</h3>" +
      '<ol class="falacias">' + HR.falacias.lista.map(function (f) {
        return '<li class="falacia">' +
          '<h4 class="falacia__nombre">' + t(f.nombre) + "</h4>" +
          '<p class="falacia__que">' + t(f.que) + "</p>" +
          '<p class="falacia__ejemplo">' + t(f.ejemplo) + "</p>" +
          (f.regla ? '<p class="falacia__regla">' + t(f.regla) + "</p>" : "") +
        "</li>";
      }).join("") + "</ol>" +
    "</section>";
    if (HR.nota) html += '<p class="herr__aviso">' + t(HR.nota) + "</p>";
    set("herramientas", envolver(html));
  }

  // ============================================================
  // Vista: preguntas frecuentes
  // ============================================================

  var PF = D.preguntas;
  if (PF) {
    html = cab("preguntas", null, PF.etiqueta, PF.titulo, PF.entradilla);
    html += '<div class="faq">' + PF.lista.map(function (q) {
      var enlace = !q.enlace ? ""
        : q.enlace.url
        ? " " + enlaceExterno(q.enlace.url, t(q.enlace.texto) + ' <span aria-hidden="true">↗</span>', "enlace-flecha")
        : !(q.enlace.destino === "#en-obras" && !(D.enObras.mostrarBot || D.enObras.mostrarFamily))
        ? ' <a class="enlace-flecha" href="' + esc(q.enlace.destino) + '">' + t(q.enlace.texto) + ' <span aria-hidden="true">→</span></a>'
        : "";
      return '<details class="faq__item"><summary>' + t(q.p) + "</summary>" +
        '<p class="faq__respuesta">' + t(q.r) + enlace + "</p></details>";
    }).join("") + "</div>";
    set("preguntas", envolver(html));
  }

  // ============================================================
  // Vista: las reglas
  // ============================================================

  html = cab("reglas", null, C.etiqueta, C.titulo, C.entradilla);
  html += '<div class="reglas">' + C.bloques.map(function (b) {
    return '<section class="bloque" aria-labelledby="bloque-' + esc(b.numero) + '">' +
      '<h3 id="bloque-' + esc(b.numero) + '"><span class="romano" aria-hidden="true">' + esc(b.numero) + "</span>" +
        '<span class="sr">Bloque ' + esc(b.numero) + ": </span>" + t(b.titulo) + "</h3>" +
      '<ol class="bloque__reglas">' + b.reglas.map(function (r) {
        return "<li><strong>" + t(r.titulo) + "</strong> " + t(r.texto) + "</li>";
      }).join("") + "</ol></section>";
  }).join("") + "</div>";
  set("reglas", envolver(html));

  // ============================================================
  // El recorrido
  // ============================================================

  var R = D.recorrido;
  var mostrarObras = D.enObras.mostrarBot || D.enObras.mostrarFamily;
  html = cab("recorrido", null, R.etiqueta, R.titulo, R.entradilla);
  html += '<ol class="mapa">' + R.estaciones.map(function (e, k) {
    var extra = "";
    if (e.actas && e.actas.mostrar) {
      extra += '<div class="actas"><p class="actas__titulo">Actas publicadas</p><ul>' +
        e.actas.items.map(function (a) {
          return "<li><cite>" + t(a.titulo) + '</cite> <span class="fecha">' + t(a.fecha) + "</span><br>" + t(a.resumen) + "</li>";
        }).join("") + "</ul>" +
        (e.actas.aviso ? "<p>" + t(e.actas.aviso) + "</p>" : "") + "</div>";
    }
    if (e.enlace) {
      extra += '<p class="estacion__enlace"><a class="enlace-flecha" href="' + esc(e.enlace.destino) + '">' + t(e.enlace.texto) + ' <span aria-hidden="true">→</span></a></p>';
    }
    return '<li class="estacion">' +
      '<div class="estacion__lado">' +
        '<span class="estacion__num" aria-hidden="true">' + (k < 9 ? "0" : "") + (k + 1) + "</span>" +
        '<p class="estacion__nombre"><span class="estacion__emoji" aria-hidden="true">' + t(e.emoji) + "</span>" + t(e.nombre) + "</p>" +
      "</div>" +
      '<div class="estacion__cuerpo">' +
        "<h3>" + t(e.pregunta) + "</h3>" +
        "<p>" + t(e.texto) + "</p>" + extra +
      "</div></li>";
  }).join("") + "</ol>";
  if (R.nota) {
    html += '<p class="mapa__nota">' + t(R.nota) +
      (mostrarObras && R.notaEnlace ? ' <a class="enlace-flecha" href="' + esc(R.notaEnlace.destino) + '">' + t(R.notaEnlace.texto) + ' <span aria-hidden="true">→</span></a>' : "") +
      "</p>";
  }
  set("recorrido", envolver(html));

  // ============================================================
  // El ciclo: calendario de dos semanas + fases
  // ============================================================

  var Q = D.ciclo;
  var dias = ["L", "M", "X", "J", "V", "S", "D", "L", "M", "X", "J", "V", "S", "D"];
  var ultima = Q.fases.length - 1;

  function barra(desde, hasta, clase) {
    // --d: columna en escritorio (la 1 es la del nombre); --m: columna en móvil.
    return '<span class="barra' + (clase ? " " + clase : "") + '" style="--d:' + (desde + 1) + ";--m:" + desde +
      ";--n:" + (hasta - desde + 1) + '"></span>';
  }

  var calendario =
    '<div class="calendario" aria-hidden="true">' +
      '<div class="cal__fila cal__fila--semanas"><span class="cal__nombre"></span>' +
        '<span class="cal__semana" style="--d:2;--m:1;--n:7">Semana 1</span>' +
        '<span class="cal__semana" style="--d:9;--m:8;--n:7">Semana 2</span></div>' +
      '<div class="cal__fila cal__fila--dias"><span class="cal__nombre"></span>' +
        dias.map(function (d, k) {
          return '<span class="cal__dia' + (k % 7 > 4 ? " finde" : "") + '" style="--d:' + (k + 2) + ";--m:" + (k + 1) + ';--n:1">' + d + "</span>";
        }).join("") + "</div>" +
      Q.fases.map(function (f, k) {
        var esc_ = k === ultima;
        var barras = "";
        if (f.dias) {
          barras += f.dias[0] === f.dias[1]
            ? barra(f.dias[0], f.dias[1], "barra--punto")
            : barra(f.dias[0], f.dias[1], esc_ ? "barra--escenario" : "");
        }
        (f.quiza || []).forEach(function (d) { barras += barra(d, d, "barra--quiza"); });
        return '<div class="cal__fila' + (esc_ ? " cal__fila--escenario" : "") + '">' +
          '<span class="cal__nombre">' + (k + 1) + " · " + t(f.nombre).replace(/\s*🧙‍♂️/, "") + "</span>" + barras + "</div>";
      }).join("") +
    "</div>" +
    (Q.fases.some(function (f) { return f.quiza; })
      ? '<p class="cal__leyenda" aria-hidden="true"><span class="barra barra--quiza"></span> ' + t(Q.leyendaQuiza) + "</p>"
      : "");

  html = cab("ciclo", null, Q.etiqueta, Q.titulo, Q.entradilla);
  html += calendario;
  html += '<ol class="fases">' + Q.fases.map(function (f, k) {
    return '<li' + (k === ultima ? ' class="fase--escenario"' : "") + '>' +
      '<p class="fase__cuando">' + t(f.cuando) + "</p>" +
      "<h3>" + t(f.nombre) + "</h3><p>" + t(f.texto) + "</p></li>";
  }).join("") + "</ol>";
  html += '<p class="ciclo__cierre">' + t(Q.cierre) + "</p>" +
    '<p class="nota-margen">' + t(Q.notaIA) + "</p>";
  set("ciclo", envolver(html));

  // ============================================================
  // Temas que podríamos conversar
  // ============================================================

  var TM = D.temas;
  function srcset(nombre) {
    var base = "assets/img/temas/" + esc(nombre);
    return 'src="' + base + '-720.jpg" srcset="' + base + "-720.jpg 720w, " + base + '-1344.jpg 1344w"';
  }
  function tarjetaTema(it) {
    var imagen = it.imagen
      ? '<figure class="tema__imagen"><img ' + srcset(it.imagen) +
        ' sizes="(min-width: 68rem) 33vw, (min-width: 44rem) 50vw, 100vw" width="1344" height="756" loading="lazy" alt="' + esc(it.alt) + '">' +
        "<figcaption>" + t(TM.notaIA) + "</figcaption></figure>"
      : '<div class="tema__imagen tema__imagen--falta"><mark class="falta">[FALTA: imagen del tema]</mark></div>';
    return '<li class="tema">' + imagen +
      '<div class="tema__cuerpo">' +
        '<p class="tema__etiqueta">' + t(it.etiqueta) + "</p>" +
        "<h3>" + t(it.titulo) + "</h3>" +
        (it.pregunta ? '<p class="tema__pregunta">' + t(it.pregunta) + "</p>" : "") +
        (it.texto ? '<p class="tema__texto">' + t(it.texto) + "</p>" : "") +
        (it.fuente && it.fuente.url ? '<p class="tema__fuente">' +
          enlaceExterno(it.fuente.url, t(it.fuente.texto) + ' <span aria-hidden="true">↗</span>', "enlace-flecha") + "</p>" : "") +
        '<p class="tema__origen">' + t(it.origen) + "</p>" +
      "</div></li>";
  }
  var tarjetaProponer =
    '<li class="tema tema--proponer"><div class="tema__cuerpo">' +
      '<span class="tema__signo" aria-hidden="true">?</span>' +
      "<h3>" + t(TM.proponer.titulo) + '</h3><p class="tema__texto">' + t(TM.proponer.texto) + "</p>" +
    "</div></li>";

  html = cab("temas-inicio", 3, TM.etiqueta, TM.titulo, TM.entradilla);
  html += '<ul class="temas">' + TM.items.slice(0, 3).map(tarjetaTema).join("") + tarjetaProponer + "</ul>" +
    '<p class="temas__mas"><a class="enlace-flecha" href="#temas">Ver todos los temas <span aria-hidden="true">→</span></a></p>';
  set("temas-inicio", envolver(html));

  var portadaTemas = TM.portada && TM.portada.imagen
    ? '<figure class="temas__portada"><img src="assets/img/temas/' + esc(TM.portada.imagen) + '-1344.jpg" width="1344" height="756" alt="' + esc(TM.portada.alt) + '">' +
      "<figcaption>" + t(TM.notaIA) + "</figcaption></figure>"
    : "";
  html = cab("temas", null, TM.etiqueta, TM.titulo, TM.entradilla) + portadaTemas;
  html += '<ul class="temas">' + TM.items.map(tarjetaTema).join("") + tarjetaProponer + "</ul>";
  set("temas", envolver(html));

  // ============================================================
  // Vista: las fuentes
  // ============================================================

  var F = D.fuentes;
  html = cab("fuentes", null, F.etiqueta, F.titulo, F.entradilla);
  html += '<blockquote class="advertencia"><p>' + t(F.advertencia) + "</p><footer>Del canal " + t("#explicación-de-las-revistas") + "</footer></blockquote>";
  html += F.grupos.map(function (g) {
    return '<section class="grupo" aria-label="' + esc(g.titulo) + '"><h3 class="subetiqueta">' + t(g.titulo) + "</h3>" +
      '<p class="grupo__nota">' + t(g.nota) + "</p>" +
      g.medios.map(function (m) {
        return '<details class="ficha"><summary>' +
          '<span class="ficha__nombre">' + t(m.nombre) + "</span>" +
          '<span class="ficha__etiqueta">' + t(m.etiqueta) + "</span></summary>" +
          '<div class="ficha__cuerpo"><dl>' +
            "<dt>Qué es</dt><dd>" + t(m.que) + "</dd>" +
            "<dt>Historia</dt><dd>" + t(m.historia) + "</dd>" +
            "<dt>" + t(m.enfoqueTitulo) + "</dt><dd>" + t(m.enfoque) + "</dd>" +
          "</dl><p>" + enlaceExterno(m.url, "Ir a " + esc(m.nombre), "enlace-flecha") + "</p></div></details>";
      }).join("") + "</section>";
  }).join("");

  var N = F.noticias;
  html += '<section class="grupo" aria-label="' + esc(N.titulo) + '"><h3 class="subetiqueta">' + t(N.titulo) + "</h3>" +
    (N.nota ? '<p class="grupo__nota">' + t(N.nota) + "</p>" : "") +
    '<ul class="noticias">' + N.medios.map(function (m) {
      return '<li><span class="noticias__seccion">' + t(m.seccion) + "</span>" +
        enlaceExterno(m.url, esc(m.nombre)) + '<span class="noticias__desc">' + t(m.descripcion) + "</span></li>";
    }).join("") + "</ul></section>";

  html += '<section class="consejos" aria-labelledby="titulo-consejos"><h3 class="subetiqueta" id="titulo-consejos">' + t(F.consejos.titulo) + "</h3><ul>" +
    F.consejos.items.map(function (c) { return "<li><strong>" + t(c.titulo) + "</strong> " + t(c.texto) + "</li>"; }).join("") +
    "</ul></section>";
  set("fuentes", envolver(html));

  // ============================================================
  // Vista: en obras
  // ============================================================

  var O = D.enObras;
  if (!mostrarObras) {
    var seccionObras = document.getElementById("en-obras");
    if (seccionObras) seccionObras.remove();
    var item = document.querySelector('[data-nav="en-obras"]');
    if (item) item.remove();
  } else {
    html = cab("en-obras", null, O.etiqueta, O.titulo, O.entradilla) + '<div class="obras">';
    if (O.mostrarBot) {
      var B = O.bot;
      html += '<article class="obra" aria-labelledby="obra-bot">' +
        '<p class="obra__estado">' + t(B.estado) + "</p>" +
        '<p class="obra__categoria"><span aria-hidden="true">' + esc(B.emoji) + "</span> " + t(B.categoria) + "</p>" +
        '<h3 id="obra-bot">' + t(B.nombre) + "</h3>" +
        '<p class="obra__texto">' + t(B.texto).replace("/recursos", "<code>/recursos</code>") + "</p>" +
        '<dl class="cifras">' + B.cifras.map(function (c) {
          return "<div><dt>" + t(c.etiqueta) + "</dt><dd>" + t(c.valor) + "</dd></div>";
        }).join("") + "</dl>" +
        '<ul class="obra__detalle">' + B.detalle.map(function (d) { return "<li>" + t(d) + "</li>"; }).join("") + "</ul>" +
        (B.mostrarFacultades
          ? '<details class="facultades"><summary>Las siete facultades</summary><ol>' +
              B.facultades.map(function (f) { return "<li><strong>" + t(f.nombre) + ".</strong> " + t(f.areas) + "</li>"; }).join("") +
            "</ol></details>"
          : "") +
        "</article>";
    }
    if (O.mostrarFamily) {
      var Fa = O.family;
      html += '<article class="obra" aria-labelledby="obra-family">' +
        '<p class="obra__estado">' + t(Fa.estado) + "</p>" +
        '<p class="obra__categoria"><span aria-hidden="true">' + esc(Fa.emoji) + "</span> Categoría privada</p>" +
        '<h3 id="obra-family">' + t(Fa.nombre) + "</h3>" +
        '<p class="obra__texto">' + t(Fa.texto) + "</p></article>";
    }
    html += "</div>";
    set("en-obras", envolver(html));
  }

  // ============================================================
  // Pie (papel: el final del recorrido)
  // ============================================================

  var contacto = D.enlaces.contacto
    ? '<a href="' + esc(D.enlaces.contacto) + '">' + t(D.enlaces.contactoTexto) + "</a>"
    : '<mark class="falta">[FALTA: correo de la comunidad]</mark>';
  var contactoFundador = D.enlaces.contactoFundador
    ? '<a href="' + esc(D.enlaces.contactoFundador) + '">' + t(D.enlaces.contactoFundadorTexto) + "</a>"
    : "";
  var discord = D.enlaces.discord
    ? enlaceExterno(D.enlaces.discord, "Servidor de Discord")
    : '<mark class="falta">[FALTA: enlace de invitación permanente al Discord]</mark>';

  set("pie",
    '<div class="envoltura pie__interior">' +
      '<div class="pie__marca"><img src="assets/img/icono-64.png" width="48" height="48" alt="">' +
        '<p><strong>Bananas Circle</strong><br>' + t(D.pie.nota) + "</p></div>" +
      '<dl class="pie__datos">' +
        "<div><dt>Entrar</dt><dd>" + discord + "</dd></div>" +
        "<div><dt>Correo de la comunidad</dt><dd>" + contacto + "</dd></div>" +
        "<div><dt>Fundador y administrador</dt><dd>" + t(D.pie.fundador) + (contactoFundador ? "<br>" + contactoFundador : "") + "</dd></div>" +
        "<div><dt>Equipo</dt><dd>" + t(D.pie.equipo) + "</dd></div>" +
        (D.menu && D.menu.redes && D.menu.redes.length
          ? "<div><dt>Redes sociales</dt><dd><ul class=\"pie__redes\">" + D.menu.redes.map(function (r) { return "<li>" + enlaceExterno(r.url, t(r.nombre)) + "</li>"; }).join("") + "</ul></dd></div>"
          : "") +
      "</dl>" +
      '<p class="pie__creditos">Tipografías: Fraunces, Figtree y Source Serif 4, bajo licencia SIL Open Font License. ' +
        '<a href="#contenido" class="volver-arriba">Volver arriba <span aria-hidden="true">↑</span></a></p>' +
    "</div>"
  );

  // ============================================================
  // Vistas
  // Las secciones .vista solo se ven cuando la dirección termina en su #id.
  // El botón «atrás» del navegador y el enlace «Volver» regresan al punto
  // exacto de la página principal desde el que se abrió la vista.
  // ============================================================

  var principal = document.querySelectorAll(".principal");
  var vistas = Array.prototype.slice.call(document.querySelectorAll(".vista"));
  var idsVista = vistas.map(function (v) { return v.id; });
  var tituloBase = document.title;
  var abierta = null;    // id de la vista abierta, o null
  var origen = null;     // #ancla de la página principal desde la que se salió
  var volverA = 0;       // y su posición de desplazamiento
  var lanzador = null;   // enlace que abrió la vista (para devolverle el foco)
  var alInicio = false;  // el logo o «Página principal» del menú: siempre arriba, no al punto de origen

  function ancla(url) {
    var k = String(url || "").indexOf("#");
    var h = k === -1 ? "" : String(url).slice(k + 1);
    return h || "inicio";
  }

  document.addEventListener("click", function (ev) {
    var enlace = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (enlace && !abierta && idsVista.indexOf(enlace.getAttribute("href").slice(1)) !== -1) {
      lanzador = enlace;
    }
    if (enlace && enlace.getAttribute("href") === "#inicio" && !enlace.hasAttribute("data-volver")) alInicio = true;
    var a = ev.target.closest && ev.target.closest("a[data-volver]");
    if (!a || !abierta) return;
    ev.preventDefault();
    location.hash = origen || "inicio";
  });

  function marcarNav(id) {
    document.querySelectorAll(".cabecera nav a").forEach(function (a) {
      if (id && a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function mostrar(ev) {
    var id = location.hash.slice(1);

    if (idsVista.indexOf(id) !== -1) {
      if (!abierta) {
        origen = ev ? ancla(ev.oldURL) : null;
        volverA = window.scrollY;
      }
      principal.forEach(function (s) { s.hidden = true; });
      vistas.forEach(function (v) { v.hidden = v.id !== id; });
      var h2 = document.getElementById("titulo-" + id);
      document.title = (h2.getAttribute("data-etiqueta") || h2.textContent) + " · Bananas Circle";
      document.body.setAttribute("data-vista", id);
      window.scrollTo({ top: 0, behavior: "instant" });
      h2.focus({ preventScroll: true });
      abierta = id;
      marcarNav(id);
      return;
    }

    var veniaDeVista = abierta !== null;
    principal.forEach(function (s) { s.hidden = false; });
    vistas.forEach(function (v) { v.hidden = true; });
    document.title = tituloBase;
    document.body.removeAttribute("data-vista");
    abierta = null;
    marcarNav(null);

    var irArriba = alInicio;
    alInicio = false;
    if (veniaDeVista && origen && ancla(id) === origen && !irArriba) {
      window.scrollTo({ top: volverA, behavior: "instant" });
      if (lanzador && document.contains(lanzador) && !lanzador.closest("[hidden]")) {
        lanzador.focus({ preventScroll: true });
      }
    } else if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (id) {
      var destino = document.getElementById(id);
      if (destino) {
        // Descuenta el encabezado fijo para que el título no quede debajo.
        var cab = document.querySelector(".cabecera");
        var alto = cab ? cab.getBoundingClientRect().height : 0;
        window.scrollTo({ top: destino.getBoundingClientRect().top + window.scrollY - alto, behavior: "instant" });
      }
    }
    if (veniaDeVista) { origen = null; lanzador = null; }
  }

  // ---------- Menú (botón de tres líneas) ----------
  // Todas las secciones, redes, contacto y el modo oscuro.
  // La página siempre abre en modo claro: el oscuro dura mientras la página siga abierta.
  (function () {
    var boton = document.getElementById("menu-boton");
    var panel = document.getElementById("menu-panel");
    if (!boton || !panel) return;
    var raiz = document.documentElement;
    var color = document.querySelector("meta[name=theme-color]");
    var redes = (D.menu && D.menu.redes) || [];

    var secciones = [["inicio", { etiqueta: "Página principal" }], ["para-ti", { etiqueta: "¿Es para ti?" }]].concat(partes);
    panel.innerHTML =
      '<div class="menu-panel__interior">' +
        '<nav class="menu-panel__grupo" aria-labelledby="menu-secciones"><h2 class="menu-panel__rotulo" id="menu-secciones">Secciones</h2><ul>' +
          secciones.map(function (p) { return '<li><a href="#' + p[0] + '">' + t(p[1].etiqueta.split(" · ")[0]) + "</a></li>"; }).join("") +
        "</ul></nav>" +
        '<div class="menu-panel__grupo"><h2 class="menu-panel__rotulo">Redes sociales</h2>' +
          (redes.length
            ? "<ul>" + redes.map(function (r) { return "<li>" + enlaceExterno(r.url, t(r.nombre)) + "</li>"; }).join("") + "</ul>"
            : '<p><mark class="falta">[FALTA: enlaces a las redes sociales]</mark></p>') +
        "</div>" +
        '<div class="menu-panel__grupo"><h2 class="menu-panel__rotulo">Contacto</h2><ul>' +
          '<li><span class="menu-panel__quien">Comunidad</span>' + contacto + "</li>" +
          (contactoFundador ? '<li><span class="menu-panel__quien">Fundador y administrador</span>' + contactoFundador + "</li>" : "") +
          "<li>" + discord + "</li>" +
        "</ul></div>" +
        '<div class="menu-panel__grupo"><h2 class="menu-panel__rotulo">Apariencia</h2>' +
          '<button class="interruptor" id="interruptor-oscuro" type="button" role="switch" aria-checked="false">' +
            '<span class="interruptor__pista" aria-hidden="true"><span class="interruptor__bola"></span></span>Modo oscuro</button>' +
        "</div>" +
      "</div>";

    var interruptor = document.getElementById("interruptor-oscuro");
    interruptor.addEventListener("click", function () {
      var oscuro = raiz.getAttribute("data-tema") !== "oscuro";
      raiz.setAttribute("data-tema", oscuro ? "oscuro" : "claro");
      interruptor.setAttribute("aria-checked", oscuro ? "true" : "false");
      if (color) color.setAttribute("content", oscuro ? "#131211" : "#FFFFFF");
    });

    function colocar() {
      var cab = document.querySelector(".cabecera");
      panel.style.top = (cab ? cab.getBoundingClientRect().bottom : 0) + "px";
    }
    function abrir() {
      colocar();
      panel.hidden = false;
      boton.setAttribute("aria-expanded", "true");
      boton.setAttribute("aria-label", "Cerrar menú");
    }
    function cerrar(devolverFoco) {
      if (panel.hidden) return;
      panel.hidden = true;
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Menú");
      if (devolverFoco) boton.focus();
    }
    boton.hidden = false;
    boton.addEventListener("click", function () { if (panel.hidden) abrir(); else cerrar(false); });
    // Un enlace del menú lo cierra; el interruptor no.
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) cerrar(true); });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !boton.contains(e.target)) cerrar(false);
    });
    window.addEventListener("resize", function () { if (!panel.hidden) colocar(); });
  })();

  // «Saltar al contenido»: lleva el foco al contenido de lo que se está viendo,
  // sin cambiar la dirección (si no, el enrutador volvería a la página principal).
  var saltar = document.querySelector(".saltar");
  if (saltar) {
    saltar.addEventListener("click", function (e) {
      e.preventDefault();
      var destino = abierta ? document.getElementById("titulo-" + abierta) : document.getElementById("titulo-portada");
      if (!destino) destino = document.getElementById("contenido");
      if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
      if (abierta) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        var cab = document.querySelector(".cabecera");
        var alto = cab ? cab.getBoundingClientRect().height : 0;
        var y = destino.getBoundingClientRect().top + window.scrollY - alto - 24;
        if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
      }
    });
  }

  // «Volver arriba» (pie): sube al principio de lo que se está viendo, sin cambiar de vista.
  var arriba = document.querySelector(".volver-arriba");
  if (arriba) {
    arriba.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      // El foco va al título de la vista abierta o, en la página principal, al inicio del contenido.
      var destino = abierta ? document.querySelector("#" + abierta + " h2") : document.getElementById("contenido");
      if (destino) {
        if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
        destino.focus({ preventScroll: true });
      }
    });
  }

  window.addEventListener("hashchange", mostrar);
  mostrar();

  // Al cargar con #vista, el navegador salta al ancla después del script:
  // se vuelve a colocar la vista arriba, con la cabecera visible.
  window.addEventListener("load", function () {
    if (abierta) window.scrollTo({ top: 0, behavior: "instant" });
  });
})();
