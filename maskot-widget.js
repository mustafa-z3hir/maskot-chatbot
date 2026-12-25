/**
 * Canlı Maskot & DM Chatbot Widget
 * Kurulum: Web sitenizin </body> etiketinden hemen önce şu tek satırı ekleyin:
 * <script src="maskot-widget.js"></script>
 */
(function() {
  if (document.getElementById('mascot')) return;
  const style = document.createElement('style');
  style.textContent = "  #fab,#chat,#notif,#thought{box-sizing:border-box;font-family:'Segoe UI',system-ui,-apple-system,sans-serif}\n  #fab *,#chat *,#notif *,#thought *{box-sizing:border-box;margin:0;padding:0}\n\n  #fab{position:fixed;right:28px;bottom:24px;width:64px;height:64px;border-radius:50%;border:0;cursor:pointer;z-index:9998;\n    background:radial-gradient(circle at 30% 30%,#3b82f6,#1d4ed8);box-shadow:0 12px 28px -6px rgba(29,78,216,.55);display:grid;place-items:center;\n    transition:transform .35s cubic-bezier(.3,1.5,.5,1)}\n  #fab:hover{transform:scale(1.05)}\n  #fab svg{width:28px;height:28px;fill:#fff}\n  #fab.hidden{transform:scale(0)}\n  #fab .badge{position:absolute;top:-2px;left:-2px;width:20px;height:20px;border-radius:50%;background:#ef4444;color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.5,.5,1)}\n  #fab .badge.show{transform:scale(1)}\n\n  #chat{position:fixed;right:28px;bottom:24px;width:min(368px,calc(100vw - 32px));height:min(520px,calc(100vh - 165px));z-index:9995;\n    background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 24px 60px -16px rgba(15,23,42,.28);display:flex;flex-direction:column;overflow:hidden;\n    transform-origin:bottom right;transform:scale(.15);opacity:0;pointer-events:none;\n    transition:transform .42s cubic-bezier(.22,.9,.3,1.08),opacity .25s}\n  #chat.open{transform:scale(1);opacity:1;pointer-events:auto}\n  .chat-head{background:linear-gradient(135deg,#1e40af,#2563eb);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px;position:relative}\n  .avatar{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font-weight:800;font-size:15px}\n  .chat-head b{font-size:15px;display:block}\n  .chat-head small{display:block;opacity:.85;font-size:12px;margin-top:1px}\n  .chat-head small::before{content:'\u25cf';color:#4ade80;margin-right:5px}\n  #chatClose{position:absolute;right:14px;top:50%;margin-top:-16px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:19px;cursor:pointer;transition:transform .12s,background .15s}\n  #chatClose:hover{background:rgba(255,255,255,.28)}\n  #chatClose.pressed{transform:scale(.78);background:#fff;color:#1d4ed8}\n\n  #msgs{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#f8fafc}\n  .msg{max-width:84%;padding:10px 14px;border-radius:14px;line-height:1.48;font-size:13.5px;animation:pop .24s ease}\n  .msg.bot{background:#fff;color:#0f172a;border:1px solid #e2e8f0;align-self:flex-start;border-bottom-left-radius:4px}\n  .msg.user{background:#1d4ed8;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}\n  .msg.typing span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#94a3b8;animation:dot 1s infinite}\n  .msg.typing span:nth-child(2){animation-delay:.15s}.msg.typing span:nth-child(3){animation-delay:.3s}\n  @keyframes dot{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}\n  @keyframes pop{from{transform:translateY(6px);opacity:0}}\n\n  .chips{display:flex;gap:6px;padding:8px 12px;background:#f8fafc;border-top:1px solid #eef2f6;overflow-x:auto;scrollbar-width:none}\n  .chips::-webkit-scrollbar{display:none}\n  .chip{border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:99px;padding:5px 11px;font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;transition:border-color .15s,color .15s,background .15s}\n  .chip:hover{border-color:#2563eb;color:#1d4ed8;background:#eff6ff}\n\n  .chat-input{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e2e8f0;background:#fff}\n  .chat-input input{flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:9px 12px;font-size:13.5px;outline:none;transition:border-color .15s}\n  .chat-input input:focus{border-color:#2563eb}\n  .chat-input button{border:0;border-radius:10px;background:#1d4ed8;color:#fff;width:42px;font-size:15px;cursor:pointer;transition:background .15s}\n  .chat-input button:hover{background:#1e3a8a}\n\n  #mascot{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999}\n\n  #notif{position:fixed;z-index:10000;background:#fff;color:#0f172a;border:1px solid #e2e8f0;padding:11px 15px;border-radius:14px;border-bottom-right-radius:4px;box-shadow:0 12px 28px -10px rgba(15,23,42,.22);\n    font-size:13.5px;max-width:235px;cursor:pointer;opacity:0;transform:translateY(8px) scale(.94);transform-origin:bottom right;transition:opacity .28s,transform .28s cubic-bezier(.25,1.3,.5,1);pointer-events:none}\n  #notif.show{opacity:1;transform:none;pointer-events:auto}\n  #notif b{color:#1d4ed8}\n\n  #thought{position:fixed;z-index:10000;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:7px 11px;box-shadow:0 8px 20px -8px rgba(15,23,42,.22);\n    display:flex;gap:4px;opacity:0;transform:scale(.6);transform-origin:bottom left;transition:opacity .22s,transform .22s cubic-bezier(.25,1.3,.5,1);pointer-events:none}\n  #thought.show{opacity:1;transform:none}\n  #thought i{width:7px;height:7px;border-radius:50%;background:#2563eb;animation:dot 1s infinite}\n  #thought i:nth-child(2){animation-delay:.15s}#thought i:nth-child(3){animation-delay:.3s}\n  #thought::before,#thought::after{content:'';position:absolute;background:#fff;border:1px solid #e2e8f0;border-radius:50%}\n  #thought::before{width:10px;height:10px;left:4px;bottom:-9px}\n  #thought::after{width:5px;height:5px;left:-1px;bottom:-16px}\n";
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <button id="fab" class="hidden" aria-label="Sohbeti aç">
      <svg viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .3 2.1.4 3.2.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>
      <span class="badge">1</span>
    </button>
    <div id="chat">
      <div class="chat-head">
        <div class="avatar">1</div>
        <div><b>VEGA DİJİTAL Asistan</b><small>Çevrimiçi • Kurumsal Destek</small></div>
        <button id="chatClose" aria-label="Kapat">×</button>
      </div>
      <div id="msgs"><div class="msg bot">Merhaba, kurumsal destek hattımıza hoş geldiniz. Size nasıl yardımcı olabilirim?</div></div>
      <div class="chips">
        <button class="chip" type="button" data-q="Hizmetleriniz nelerdir?">📋 Hizmetlerimiz</button>
        <button class="chip" type="button" data-q="Projemiz için fiyat teklifi almak istiyoruz.">💼 Teklif İste</button>
        <button class="chip" type="button" data-q="Online toplantı planlayabilir miyiz?">📅 Toplantı Planla</button>
        <button class="chip" type="button" data-q="İletişim bilgileriniz nedir?">📞 İletişim</button>
      </div>
      <form class="chat-input" id="form"><input id="input" placeholder="Mesajınızı yazın..." autocomplete="off"><button>➤</button></form>
    </div>
    <div id="notif">Merhaba! 👋 <b>Size nasıl yardımcı olabilirim?</b></div>
    <div id="thought"><i></i><i></i><i></i></div>
    <canvas id="mascot"></canvas>
  `;
  document.body.appendChild(wrap);
const SPRITES = {"head":{"x":128,"y":10,"w":256,"h":220,"px":251.0,"py":224.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjIyMCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InNoZWxsIiBjeD0iMzUlIiBjeT0iMjUlIiByPSI3NSUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjhmYWZjIi8+PHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiNjYmQ1ZTEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2NDc0OGIiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InZpc29yIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwZjE3MmEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMxZTFiNGIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImFjY2VudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjM2NmYxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8bGluZSB4MT0iMTI4IiB5MT0iMzYiIHgyPSIxMjgiIHkyPSIxNCIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxjaXJjbGUgY3g9IjEyOCIgY3k9IjE0IiByPSIxMSIgZmlsbD0idXJsKCNhY2NlbnQpIiBzdHJva2U9IiNlMGYyZmUiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxyZWN0IHg9IjgiIHk9Ijk0IiB3aWR0aD0iMjQiIGhlaWdodD0iNTQiIHJ4PSIxMiIgZmlsbD0idXJsKCNhY2NlbnQpIiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxyZWN0IHg9IjIyNCIgeT0iOTQiIHdpZHRoPSIyNCIgaGVpZ2h0PSI1NCIgcng9IjEyIiBmaWxsPSJ1cmwoI2FjY2VudCkiIHN0cm9rZT0iI2UyZThmMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPHJlY3QgeD0iMjQiIHk9IjM0IiB3aWR0aD0iMjA4IiBoZWlnaHQ9IjE3MCIgcng9IjY4IiBmaWxsPSJ1cmwoI3NoZWxsKSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjUiLz4KICA8cGF0aCBkPSJNNTggNTAgUTEyOCAzNiAxOTggNTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuNyIvPgogIDxyZWN0IHg9IjQ0IiB5PSI2NCIgd2lkdGg9IjE2OCIgaGVpZ2h0PSIxMDIiIHJ4PSIzOCIgZmlsbD0idXJsKCN2aXNvcikiIHN0cm9rZT0iIzM4YmRmOCIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTTYyIDc2IFExMjggNjYgMTk0IDc2IiBmaWxsPSJub25lIiBzdHJva2U9IiMzOGJkZjgiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iMC4zNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTEwNCAxNDYgUTEyOCAxNjIgMTUyIDE0NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4="},"headBack":{"x":128,"y":10,"w":256,"h":220,"px":251.0,"py":224.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjIyMCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InNoZWxsQiIgY3g9IjUwJSIgY3k9IjMwJSIgcj0iNzAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2NiZDVlMSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzQ3NTU2OSIvPgogICAgPC9yYWRpYWxHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYWNjZW50QiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjM2NmYxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8bGluZSB4MT0iMTI4IiB5MT0iMzYiIHgyPSIxMjgiIHkyPSIxNCIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxjaXJjbGUgY3g9IjEyOCIgY3k9IjE0IiByPSIxMSIgZmlsbD0idXJsKCNhY2NlbnRCKSIvPgogIDxyZWN0IHg9IjgiIHk9Ijk0IiB3aWR0aD0iMjQiIGhlaWdodD0iNTQiIHJ4PSIxMiIgZmlsbD0iIzRmNDZlNSIvPgogIDxyZWN0IHg9IjIyNCIgeT0iOTQiIHdpZHRoPSIyNCIgaGVpZ2h0PSI1NCIgcng9IjEyIiBmaWxsPSIjNGY0NmU1Ii8+CiAgPHJlY3QgeD0iMjQiIHk9IjM0IiB3aWR0aD0iMjA4IiBoZWlnaHQ9IjE3MCIgcng9IjY4IiBmaWxsPSJ1cmwoI3NoZWxsQikiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSI1Ii8+CiAgPGNpcmNsZSBjeD0iMTI4IiBjeT0iMTE4IiByPSIyOCIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNMTE2IDExMiBMMTI4IDEyOCBMMTQwIDExMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWVlYWQ0IiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4="},"eyes":{"x":172,"y":120,"w":157,"h":73,"px":251.0,"py":157.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTcgNzMiIHdpZHRoPSIxNTciIGhlaWdodD0iNzMiPgogIDxkZWZzPgogICAgPHJhZGlhbEdyYWRpZW50IGlkPSJlZyIgY3g9IjQ1JSIgY3k9IjQwJSIgcj0iNjAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2UwZjJmZSIvPjxzdG9wIG9mZnNldD0iNDUlIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDI4NGM3Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogIDwvZGVmcz4KICA8ZWxsaXBzZSBjeD0iNDQiIGN5PSIzNiIgcng9IjE5IiByeT0iMjMiIGZpbGw9InVybCgjZWcpIi8+CiAgPGVsbGlwc2UgY3g9IjExMyIgY3k9IjM2IiByeD0iMTkiIHJ5PSIyMyIgZmlsbD0idXJsKCNlZykiLz4KICA8Y2lyY2xlIGN4PSI1MSIgY3k9IjI3IiByPSI2LjUiIGZpbGw9IiNmZmZmZmYiLz4KICA8Y2lyY2xlIGN4PSIxMjAiIGN5PSIyNyIgcj0iNi41IiBmaWxsPSIjZmZmZmZmIi8+CiAgPGNpcmNsZSBjeD0iMzgiIGN5PSI0NiIgcj0iMyIgZmlsbD0iI2JhZTZmZCIgb3BhY2l0eT0iMC44Ii8+CiAgPGNpcmNsZSBjeD0iMTA3IiBjeT0iNDYiIHI9IjMiIGZpbGw9IiNiYWU2ZmQiIG9wYWNpdHk9IjAuOCIvPgo8L3N2Zz4="},"shock":{"x":187,"y":111,"w":129,"h":84,"px":251.0,"py":157.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjkgODQiIHdpZHRoPSIxMjkiIGhlaWdodD0iODQiPgogIDxjaXJjbGUgY3g9IjM0IiBjeT0iMzIiIHI9IjE5IiBmaWxsPSIjMGYxNzJhIiBzdHJva2U9IiNmYmJmMjQiIHN0cm9rZS13aWR0aD0iNiIvPgogIDxjaXJjbGUgY3g9IjM0IiBjeT0iMzIiIHI9IjciIGZpbGw9IiNmZWYwOGEiLz4KICA8Y2lyY2xlIGN4PSI5NSIgY3k9IjMyIiByPSIxOSIgZmlsbD0iIzBmMTcyYSIgc3Ryb2tlPSIjZmJiZjI0IiBzdHJva2Utd2lkdGg9IjYiLz4KICA8Y2lyY2xlIGN4PSI5NSIgY3k9IjMyIiByPSI3IiBmaWxsPSIjZmVmMDhhIi8+CiAgPGVsbGlwc2UgY3g9IjY0IiBjeT0iNjgiIHJ4PSIxMyIgcnk9IjExIiBmaWxsPSIjZmI3MTg1IiBzdHJva2U9IiNmZmU0ZTYiIHN0cm9rZS13aWR0aD0iMyIvPgo8L3N2Zz4="},"torso":{"x":185,"y":211,"w":132,"h":146,"px":251.0,"py":287.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzIgMTQ2IiB3aWR0aD0iMTMyIiBoZWlnaHQ9IjE0NiI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InRzIiBjeD0iMzUlIiBjeT0iMjUlIiByPSI3NSUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjhmYWZjIi8+PHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiNjYmQ1ZTEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2NDc0OGIiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImNvcmUiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBlYTVlOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzYzNjZmMSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3QgeD0iMTIiIHk9IjYiIHdpZHRoPSIxMDgiIGhlaWdodD0iMTM0IiByeD0iNDAiIGZpbGw9InVybCgjdHMpIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNSIvPgogIDxyZWN0IHg9IjMwIiB5PSIzMCIgd2lkdGg9IjcyIiBoZWlnaHQ9IjUyIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiIHN0cm9rZT0idXJsKCNjb3JlKSIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTTQ4IDQ4IEw2NiA2OCBMODQgNDgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVlZWFkNCIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KICA8Y2lyY2xlIGN4PSI0OCIgY3k9IjEwOCIgcj0iNiIgZmlsbD0iIzM4YmRmOCIvPgogIDxjaXJjbGUgY3g9IjY2IiBjeT0iMTA4IiByPSI2IiBmaWxsPSIjNWVlYWQ0Ii8+CiAgPGNpcmNsZSBjeD0iODQiIGN5PSIxMDgiIHI9IjYiIGZpbGw9IiM4MThjZjgiLz4KPC9zdmc+"},"torsoBack":{"x":185,"y":211,"w":132,"h":146,"px":251.0,"py":287.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzIgMTQ2IiB3aWR0aD0iMTMyIiBoZWlnaHQ9IjE0NiI+CiAgPHJlY3QgeD0iMTIiIHk9IjYiIHdpZHRoPSIxMDgiIGhlaWdodD0iMTM0IiByeD0iNDAiIGZpbGw9IiM2NDc0OGIiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSI1Ii8+CiAgPHJlY3QgeD0iMzQiIHk9IjM0IiB3aWR0aD0iNjQiIGhlaWdodD0iNzQiIHJ4PSIxNiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjMiLz4KICA8bGluZSB4MT0iNDgiIHkxPSI1NCIgeDI9Ijg0IiB5Mj0iNTQiIHN0cm9rZT0iIzVlZWFkNCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8bGluZSB4MT0iNDgiIHkxPSI3MSIgeDI9Ijg0IiB5Mj0iNzEiIHN0cm9rZT0iIzM4YmRmOCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8bGluZSB4MT0iNDgiIHkxPSI4OCIgeDI9Ijg0IiB5Mj0iODgiIHN0cm9rZT0iIzgxOGNmOCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9zdmc+"},"armL":{"x":50,"y":225,"w":166,"h":126,"px":200.0,"py":251.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjYgMTI2IiB3aWR0aD0iMTY2IiBoZWlnaHQ9IjEyNiI+CiAgPHBhdGggZD0iTTE0MiAyNiBRODIgNTQgMzQgODYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSIyNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTE0MiAyNiBRODIgNTQgMzQgODYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YxZjVmOSIgc3Ryb2tlLXdpZHRoPSIxOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMjgiIGN5PSI5MCIgcj0iMTkiIGZpbGw9IiMzOGJkZjgiIHN0cm9rZT0iIzBmMTcyYSIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGNpcmNsZSBjeD0iMjQiIGN5PSI4NSIgcj0iNSIgZmlsbD0iI2UwZjJmZSIvPgo8L3N2Zz4="},"armR":{"x":286,"y":225,"w":176,"h":126,"px":302.5,"py":251.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzYgMTI2IiB3aWR0aD0iMTc2IiBoZWlnaHQ9IjEyNiI+CiAgPHBhdGggZD0iTTMyIDI2IFE5NCA1NCAxNDIgODYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSIyNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTMyIDI2IFE5NCA1NCAxNDIgODYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YxZjVmOSIgc3Ryb2tlLXdpZHRoPSIxOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMTQ4IiBjeT0iOTAiIHI9IjE5IiBmaWxsPSIjMzhiZGY4IiBzdHJva2U9IiMwZjE3MmEiIHN0cm9rZS13aWR0aD0iNCIvPgogIDxjaXJjbGUgY3g9IjE0NCIgY3k9Ijg1IiByPSI1IiBmaWxsPSIjZTBmMmZlIi8+Cjwvc3ZnPg=="},"legL":{"x":165,"y":225,"w":89,"h":248,"px":214.0,"py":332.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4OSAyNDgiIHdpZHRoPSI4OSIgaGVpZ2h0PSIyNDgiPgogIDxyZWN0IHg9IjI4IiB5PSIxNCIgd2lkdGg9IjMyIiBoZWlnaHQ9IjE4NiIgcng9IjE2IiBmaWxsPSIjY2JkNWUxIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iNSIvPgogIDxyZWN0IHg9IjE0IiB5PSIxOTIiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MiIgcng9IjIwIiBmaWxsPSIjNGY0NmU1IiBzdHJva2U9IiNlMGYyZmUiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4="},"legR":{"x":248,"y":225,"w":99,"h":248,"px":288.5,"py":332.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5OSAyNDgiIHdpZHRoPSI5OSIgaGVpZ2h0PSIyNDgiPgogIDxyZWN0IHg9IjM0IiB5PSIxNCIgd2lkdGg9IjMyIiBoZWlnaHQ9IjE4NiIgcng9IjE2IiBmaWxsPSIjY2JkNWUxIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iNSIvPgogIDxyZWN0IHg9IjIwIiB5PSIxOTIiIHdpZHRoPSI2NCIgaGVpZ2h0PSI0MiIgcng9IjIwIiBmaWxsPSIjNGY0NmU1IiBzdHJva2U9IiNlMGYyZmUiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4="},"sitLegL":{"x":181,"y":290,"w":70,"h":143,"px":217.0,"py":317.5,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MCAxNDMiIHdpZHRoPSI3MCIgaGVpZ2h0PSIxNDMiPgogIDxyZWN0IHg9IjE4IiB5PSIxMCIgd2lkdGg9IjMyIiBoZWlnaHQ9IjkyIiByeD0iMTYiIGZpbGw9IiNjYmQ1ZTEiIHN0cm9rZT0iIzY0NzQ4YiIgc3Ryb2tlLXdpZHRoPSI1Ii8+CiAgPHJlY3QgeD0iOCIgeT0iOTYiIHdpZHRoPSI1NCIgaGVpZ2h0PSIzNiIgcng9IjE4IiBmaWxsPSIjNGY0NmU1IiBzdHJva2U9IiNlMGYyZmUiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4="},"sitLegR":{"x":258,"y":292,"w":71,"h":155,"px":291.0,"py":319.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MSAxNTUiIHdpZHRoPSI3MSIgaGVpZ2h0PSIxNTUiPgogIDxyZWN0IHg9IjE5IiB5PSIxMCIgd2lkdGg9IjMyIiBoZWlnaHQ9IjEwNCIgcng9IjE2IiBmaWxsPSIjY2JkNWUxIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iNSIvPgogIDxyZWN0IHg9IjkiIHk9IjEwOCIgd2lkdGg9IjU0IiBoZWlnaHQ9IjM2IiByeD0iMTgiIGZpbGw9IiM0ZjQ2ZTUiIHN0cm9rZT0iI2UwZjJmZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+Cjwvc3ZnPg=="},"thinkArm":{"x":263,"y":190,"w":79,"h":109,"px":310.0,"py":260.0,"src":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3OSAxMDkiIHdpZHRoPSI3OSIgaGVpZ2h0PSIxMDkiPgogIDxwYXRoIGQ9Ik0xOCA5MiBRNTYgNjQgNDIgMjIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSIyMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTE4IDkyIFE1NiA2NCA0MiAyMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjFmNWY5IiBzdHJva2Utd2lkdGg9IjE0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8Y2lyY2xlIGN4PSI0MCIgY3k9IjE4IiByPSIxNSIgZmlsbD0iIzM4YmRmOCIgc3Ryb2tlPSIjMGYxNzJhIiBzdHJva2Utd2lkdGg9IjQiLz4KPC9zdmc+"}};
const IMGS = {};
for (const [k, v] of Object.entries(SPRITES)) {
  const img = new Image(); img.src = v.src; IMGS[k] = img;
}

const canvas = document.getElementById('mascot');
const ctx = canvas.getContext('2d');
let W = innerWidth, H = innerHeight, DPR = Math.min(devicePixelRatio || 1, 2), SCALE = 0.25;

const $ = id => document.getElementById(id);
const fab = $('fab'), badge = fab.querySelector('.badge'), chat = $('chat'), closeBtn = $('chatClose');
const msgs = $('msgs'), form = $('form'), input = $('input'), notif = $('notif'), thought = $('thought');

const pos = { x: 0, y: 0 };
const P = { sit: 0, climb: 0, fall: 0, jump: 0, think: 0, thumb: 0, wave: 0, squash: 0 };
let yaw = 0, targetYaw = 0, phase = 0, walkAmt = 0, time = 0;
let mode = 'enter', busy = true, move = null, falling = null;
let waitingReply = false, lastType = -10, pendingClose = false;
const mouse = { x: innerWidth / 2, y: innerHeight / 2 };

addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const wait = ms => new Promise(r => setTimeout(r, ms));

const FLOOR = () => H - 6;
const fabSeat = () => ({ x: W - 28 - 32, y: H - 24 - 64 + 14 });
const chatRect = () => ({ left: chat.offsetLeft, top: chat.offsetTop, w: chat.offsetWidth, h: chat.offsetHeight });
const chatSeat = () => { const c = chatRect(); return { x: c.left + c.w * .62, y: c.top + 14 }; };

const tweens = [];
const tween = (dur, fn, e = ease) => new Promise(res => tweens.push({ t: 0, dur, fn, e, res }));
const walkTo = (x, y, spd = 340) => new Promise(res => { move = { x, y, spd, res }; });
const fall = (vy = -220) => new Promise(res => { falling = { vy, res }; });
const squash = () => tween(.24, k => P.squash = Math.sin(k * Math.PI), k => k);

async function jumpTo(x, y, h, dur) {
  await tween(.09, k => P.squash = k * .45);
  await tween(.04, k => P.squash = .45 * (1 - k));
  const x0 = pos.x, y0 = pos.y;
  await tween(dur, k => { pos.x = lerp(x0, x, k); pos.y = lerp(y0, y, k) - h * 4 * k * (1 - k); P.jump = Math.sin(k * Math.PI); }, k => k);
  P.jump = 0; squash();
}

function drawPart(name, rot = 0, ox = 0, oy = 0, sx = 1, sy = 1) {
  const s = SPRITES[name], img = IMGS[name];
  if (!img || !img.complete) return;
  ctx.save();
  ctx.translate(s.px + ox, s.py + oy);
  ctx.rotate(rot);
  ctx.scale(sx, sy);
  ctx.drawImage(img, s.x - s.px, s.y - s.py, s.w, s.h);
  ctx.restore();
}

function update(dt) {
  time += dt;
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i]; tw.t += dt; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.e(k));
    if (k >= 1) { tweens.splice(i, 1); tw.res(); }
  }
  if (move) {
    const dx = move.x - pos.x, dy = move.y - pos.y, d = Math.hypot(dx, dy);
    if (d < 2) { pos.x = move.x; pos.y = move.y; const r = move.res; move = null; r(); }
    else { const st = Math.min(d, (move.spd || 340) * dt); pos.x += dx / d * st; pos.y += dy / d * st; targetYaw = clamp(dx / 80, -.35, .35); }
  }
  if (falling) {
    falling.vy += 2650 * dt; pos.y += falling.vy * dt;
    if (pos.y >= FLOOR()) { pos.y = FLOOR(); const r = falling.res; falling = null; squash(); r(); }
  }

  const sitting = (mode === 'fabSit' || mode === 'chatSit') && !busy;
  walkAmt = damp(walkAmt, move ? 1 : 0, 11, dt);
  phase += dt * 11.5 * walkAmt + dt * 8 * P.climb;
  P.fall = damp(P.fall, falling ? 1 : 0, 14, dt);
  const thinkOn = mode === 'chatSit' && !busy && (waitingReply || time - lastType < 1.5);
  P.think = damp(P.think, thinkOn ? 1 : 0, 8, dt);
  thought.classList.toggle('show', thinkOn);

  const headCenterY = pos.y - 260 * SCALE;
  const lookX = sitting || thinkOn ? clamp((mouse.x - pos.x) / 280, -1, 1) : clamp(targetYaw, -1, 1);
  const lookY = sitting ? clamp((mouse.y - headCenterY) / 260, -1, 1) : 0;
  yaw = damp(yaw, lookX, 8, dt);

  const sw = Math.sin(phase) * walkAmt;
  const cl = Math.sin(phase) * P.climb;
  const fl = Math.sin(time * 22) * P.fall;
  const kick = Math.sin(time * 2.8);
  const bob = Math.abs(Math.cos(phase)) * 9 * walkAmt + Math.sin(time * 2.2) * 2.5;

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(pos.x, pos.y);

  const sitDrop = 95 * P.sit;
  const bodyTilt = sw * .05 + fl * .2 + yaw * .045 * (1 - P.climb) + .1 * P.climb;
  const sqX = 1 + .14 * P.squash, sqY = 1 - .16 * P.squash;

  ctx.scale(SCALE * sqX, SCALE * sqY);
  ctx.rotate(bodyTilt);
  ctx.translate(-251, -470 + sitDrop - bob);

  const isClimbing = P.climb > 0.02;
  const isSitting = P.sit > 0.5;

  if (!isSitting) {
    const legLRot = sw * .35 + cl * .22 + (.45 + fl * .25) * P.fall + .25 * P.jump;
    const legRRot = -sw * .35 - cl * .22 + (-.45 - fl * .25) * P.fall - .25 * P.jump;
    const legLShiftY = Math.max(0, -sw * 18) - cl * 20;
    const legRShiftY = Math.max(0, sw * 18) + cl * 20;
    drawPart('legL', legLRot, 0, legLShiftY);
    drawPart('legR', legRRot, 0, legRShiftY);
  }

  let armLRot = -sw * .4 - .26 * P.sit + (1.15 + fl * .3) * P.fall + (2.05 + cl * .35) * P.climb + .65 * P.jump - .25 * P.think;
  const armLOy = -10 * P.sit + cl * 16 * P.climb;
  if (!isClimbing) drawPart('armL', armLRot, 0, armLOy);

  let armRRot = sw * .4 + .26 * P.sit - (1.15 - fl * .3) * P.fall + (-1.95 - cl * .35) * P.climb - .65 * P.jump;
  armRRot = lerp(armRRot, -1.35 + Math.sin(time * 10) * .28, P.wave);
  const armROy = -10 * P.sit - cl * 16 * P.climb;

  if (P.think < 0.35 && !isClimbing) drawPart('armR', armRRot, 0, armROy);

  if (isClimbing) {
    drawPart('armL', armLRot, 10, armLOy);
    drawPart('armR', armRRot, 14, armROy);
    drawPart('torsoBack', .05, 0, 0);
    drawPart('headBack', .08 + cl * .06, 4, -4);
  } else {
    drawPart('torso', 0, yaw * 4, 0);
    if (isSitting) {
      drawPart('sitLegL', kick * .09, -10, kick * 7 + 18);
      drawPart('sitLegR', -kick * .09, -6, -kick * 7 + 18);
    }
    let headRot = yaw * .15 + Math.sin(time * 1.5) * .025 - .08 * P.think + fl * .18 - .1 * P.wave;
    const headOx = yaw * 10 - 2 * P.think;
    const headOy = lookY * 6 - 3 * P.think;
    drawPart('head', headRot, headOx, headOy);

    const eyeParallaxX = headOx + ( thinkOn ? 14 : yaw * 20 );
    const eyeParallaxY = headOy + ( thinkOn ? -12 : lookY * 14 );
    const shocked = P.fall > 0.35;
    if (shocked) {
      drawPart('shock', headRot, eyeParallaxX, eyeParallaxY);
    } else {
      const blink = (time % 4.0) < 0.13 ? 0.12 : 1;
      drawPart('eyes', headRot, eyeParallaxX, eyeParallaxY, 1, blink);
    }

    if (P.think >= 0.35) {
      const tap = Math.sin(time * 6);
      drawPart('thinkArm', tap * .035, 0, tap * -2.5);
    }
  }
  ctx.restore();

  const headTop = pos.y - (435 - sitDrop) * SCALE;
  notif.style.left = clamp(pos.x - notif.offsetWidth + 20, 8, W - notif.offsetWidth - 8) + 'px';
  notif.style.top = Math.max(12, headTop - notif.offsetHeight - 8) + 'px';
  thought.style.left = Math.min(pos.x + 115 * SCALE, W - thought.offsetWidth - 8) + 'px';
  thought.style.top = Math.max(12, headTop - thought.offsetHeight - 6) + 'px';
}

let last = performance.now();
function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); requestAnimationFrame(loop); }

/* ================= Senaryolar ================= */
async function enter() {
  pos.x = W + 70; pos.y = FLOOR();
  const f = fabSeat();
  setTimeout(() => fab.classList.remove('hidden'), 200);
  await walkTo(f.x - 75, FLOOR(), 350);
  await wait(120);
  await jumpTo(f.x, f.y, 72, .44);
  await tween(.26, k => P.sit = k);
  mode = 'fabSit'; busy = false;
  await wait(350);
  notif.classList.add('show'); badge.classList.add('show');
  await tween(.24, k => P.wave = k); await wait(1150); await tween(.24, k => P.wave = 1 - k);
}

async function openChat(initialQuestion = null) {
  if (mode !== 'fabSit' || busy) return;
  busy = true; mode = 'trans';
  notif.classList.remove('show'); badge.classList.remove('show');
  fab.classList.add('hidden'); chat.classList.add('open');
  tween(.12, k => P.sit = 1 - k);
  await fall(-235);
  await wait(120);
  const c = chatRect(), s = chatSeat(), yFloor = FLOOR(), rightEdge = c.left + c.w;
  // 1. Sağ dış köşeye adım atar
  await walkTo(rightEdge + 16, yFloor - 10, 360);
  // 2. Sağ dış boşluktayken arkaya (z-index: 9990 < chat 9995) geçer ve dengeli ortalama hızla (0.98 sn) arkadan yukarı çıkar
  canvas.style.zIndex = '9990';
  const x0 = pos.x, y0 = pos.y, peekY = c.top + 108 * SCALE;
  await tween(.98, k => {
    pos.x = lerp(x0, s.x, ease(k));
    pos.y = lerp(y0, peekY, ease(k));
    targetYaw = -0.22 * (1 - k);
  });
  // 3. Kafası üst kenardan göründüğünde kısa bir an (0.26 sn) bakar, sonra üst kenara geçip oturur
  await wait(260);
  canvas.style.zIndex = '9999';
  await jumpTo(s.x, s.y, 38, .38);
  await tween(.26, k => P.sit = k);
  mode = 'chatSit'; busy = false;
  input.focus();
  if (initialQuestion) sendQuestion(initialQuestion);
  if (pendingClose) { pendingClose = false; closeChat(); }
}

async function closeChat() {
  if (!chat.classList.contains('open')) return;
  if (mode !== 'chatSit' || busy) { pendingClose = true; return; }
  busy = true; mode = 'trans'; waitingReply = false;
  await tween(.2, k => P.sit = 1 - k);
  const c = chatRect(), b = closeBtn.getBoundingClientRect(), bx = b.left + b.width / 2;
  await walkTo(bx, c.top + 8, 360);
  await wait(90);
  await jumpTo(bx, b.top + b.height * .55, 40, .36);
  closeBtn.classList.add('pressed');
  await wait(120);
  chat.classList.remove('open');
  await fall(-130);
  closeBtn.classList.remove('pressed');
  fab.classList.remove('hidden');
  await wait(240);
  const f = fabSeat();
  await jumpTo(f.x, f.y, 70, .44);
  await tween(.26, k => P.sit = k);
  mode = 'fabSit'; busy = false;
}

function addMsg(text, who) {
  const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
}
function reply(t) {
  t = t.toLocaleLowerCase('tr');
  if (/web/.test(t)) return 'Kurumsal web platformları, e-ticaret sistemleri ve yüksek trafikli özel web uygulamalarını modern mimari ve SEO standartlarıyla geliştiriyoruz.';
  if (/mobil/.test(t)) return 'iOS ve Android platformları için kurumsal güvenlik standartlarına uygun, yüksek performanslı native ve cross-platform mobil uygulamalar sunuyoruz.';
  if (/yapay zeka|otomasyon/.test(t)) return 'Şirketinize özel eğitilmiş LLM asistanları, doküman işleme ve iş süreci otomasyonlarıyla operasyonel verimliliğinizi artırıyoruz.';
  if (/bulut|devops/.test(t)) return 'AWS, Azure ve Google Cloud üzerinde yüksek erişilebilirlikli Kubernetes mimarisi, CI/CD otomasyonu ve 7/24 izleme altyapısı kuruyoruz.';
  if (/toplantı|randevu|görüşme/.test(t)) return 'Memnuniyetle. İletişim numaranızı veya e-posta adresinizi bırakırsanız proje ekibimiz bugün içinde sizinle toplantı planlayacaktır.';
  if (/fiyat|ücret|teklif/.test(t)) return 'Proje kapsamınıza özel fiyatlandırma için ihtiyaçlarınızı kısaca paylaşabilir veya info@example.com adresinden teklif talep edebilirsiniz.';
  if (/iletişim|telefon|mail|adres/.test(t)) return 'Bize info@example.com e-posta adresinden veya 0850 000 00 00 numaralı kurumsal hattımızdan ulaşabilirsiniz.';
  if (/hizmet|ne yap/.test(t)) return 'Web & Mobil Yazılım Geliştirme, Kurumsal Yapay Zeka Çözümleri, Bulut Mimarisi & DevOps ve Siber Güvenlik alanlarında hizmet veriyoruz.';
  return 'Talebiniz alındı. Kurumsal danışmanlarımız en kısa sürede size detaylı bilgi sunacaktır.';
}
function sendQuestion(text) {
  const t = text.trim(); if (!t) return;
  addMsg(t, 'user'); input.value = '';
  waitingReply = true;
  const typing = addMsg('', 'bot typing'); typing.innerHTML = '<span></span><span></span><span></span>';
  setTimeout(() => {
    typing.remove(); addMsg(reply(t), 'bot');
    waitingReply = false; lastType = -10;
  }, 1300 + Math.random() * 600);
}

input.addEventListener('input', () => { lastType = time; });
form.addEventListener('submit', e => { e.preventDefault(); sendQuestion(input.value); });
document.querySelectorAll('.chip[data-q]').forEach(btn => {
  btn.addEventListener('click', () => sendQuestion(btn.getAttribute('data-q')));
});

fab.addEventListener('click', () => openChat());
notif.addEventListener('click', () => openChat());
closeBtn.addEventListener('click', e => { e.stopPropagation(); closeChat(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeChat(); });

function resize() {
  W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 2);
  SCALE = W < 700 ? 0.20 : 0.25;
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (!busy && mode === 'fabSit') Object.assign(pos, fabSeat());
  if (!busy && mode === 'chatSit') Object.assign(pos, chatSeat());
}
addEventListener('resize', resize);
resize();
requestAnimationFrame(loop);
enter();

})();
