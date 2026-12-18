import { rooms } from './art'
import './style.css'
export const $ = (id: string) => document.getElementById(id)!
const svg = (s: string, v = 24) =>
  '<svg width="' +
  v +
  '" height="' +
  v +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">' +
  s +
  '</svg>'
const arrow = svg('<path d="M2 12H22M15 5L22 12 15 19"/>', 20)
const mark =
  '<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.35">' +
  Array.from(
    { length: 7 },
    (_, i) => '<ellipse cx="30" cy="' + (18 + i * 4) + '" rx="26" ry="' + (13 - Math.abs(i - 3) * 1.6) + '"/>',
  ).join('') +
  '</svg>'
const nav = (id: string, en: string, cn: string, icon: string) =>
  `<button id="${id}"><i>${icon}</i><strong>${en}</strong><span>${cn}</span><b>${arrow}</b></button>`
const row = (id: string, name: string, v: number, a: number, b: number, s: number = 1) =>
  `<label>${name}<input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"><output></output></label>`
const choice = (id: string, name: string, options: string[], idx = 0) =>
  `<label>${name}<select id="${id}">${options.map((x, i) => '<option ' + (idx === i ? 'selected' : '') + '>' + x + '</option>').join('')}</select></label>`
const check = (id: string, name: string, on = false) =>
  `<label>${name}<input id="${id}" type="checkbox" ${on ? 'checked' : ''}></label>`
const close = svg('<path d="M5 5L19 19M5 19L19 5"/>')
const full = svg('<path d="M3 9V4H9 M15 4H21V9M3 15V20H9M15 20H21V15"/>', 22)
document.body.insertAdjacentHTML(
  'beforeend',
  `
<div id="home">
 <header><div id="brand">${mark}</div><div class="tools"><button id="audio" aria-label="声音" title="声音">${svg('<path d="M2 10V14M7 6V18M12 2V22M17 7V17M22 9V15"/>', 22)}</button><button id="full" aria-label="全屏" title="全屏">${full}</button></div></header>
 <section>
  <h1>MUSEUM OF<br>LOST GRAVITY</h1>
  <p>失去重力的博物馆</p>
  <nav>
   ${nav('enter', 'ENTER THE MUSEUM', '进入展览', svg('<path d="M4 21H20M7 21V3H17V21M10 21V7H17"/>', 19))}
   ${nav('cinema', 'CINEMATIC TOUR', '电影漫游', svg('<path d="M5 3L20 12 5 21Z"/>', 18))}
   ${nav('settings', 'SETTINGS', '设置', svg('<path d="M1 6H6M10 6H23M1 18H14M18 18H23"/><circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="18" r="2.5"/>', 18))}
  </nav>
 </section>
 <footer><span>INTERACTIVE ART EXHIBITION</span><span class="legend"><em></em>00　 THE LAST STONE <small>重力的遗迹</small></span></footer>
</div>
<div id="hud" hidden>
 <div id="title"></div><div id="hint"></div><div id="keys">W A S D　移动　　 鼠标　观察　　 M　地图　　 F　摄影　　 Esc　暂停</div>
 <div id="quote" hidden>Perhaps gravity is the memory of belonging.<br><small>也许，重力是万物对归宿的记忆。</small></div>
</div>
<div id="tour" hidden><button id="play">Ⅱ　暂停</button><span id="clock"></span><button id="stop">退出漫游　×</button></div>
<div id="skip" hidden>Space　跳过穿越</div>
<div id="grid" hidden></div>
<aside id="photo" hidden>
 <h2>CAMERA <small>摄影</small></h2>
 ${choice('format', '画幅', ['16:9', '21:9', '9:16', '4:5', '1:1'])}
 ${row('lens', '视角 °', 52, 18, 98)}
 ${row('ev', '曝光 EV', 0, -3, 3, 0.1)}
 ${row('iris', '景深强度', 0, 0, 2, 0.05)}
 ${row('focus', '对焦 m', 8, 0.2, 55, 0.1)}
 ${choice('guides', '构图', ['无', '三分', '中心', '黄金分割'])}
 ${check('frozen', '冻结时间与装置')}
 ${choice('pixels', '长边', ['2048 px', '3840 px'])}
 <button class="primary" id="capture">EXPORT PNG　导出照片</button>
 <p>拖动观察　WASD 平移　Q / E 升降<br>H 隐藏面板　P 拍摄　F 返回</p>
</aside>
<div id="shade" hidden>
 <aside id="panel">
 <button id="close" aria-label="返回">${close}</button>
 <div id="map" hidden>
 <h2>FLOOR PLAN <small>导览</small></h2>
 <p>选择展厅直接前往　/　数字键 0 – 7</p>
 <div id="route"></div>
 <p id="progress"></p>
 </div>
 <div id="options">
 <h2 id="optTitle">SETTINGS <small>设置</small></h2>
 ${choice('quality', '画质', ['Low', 'Medium', 'High', 'Ultra'], 2)}
 ${check('dynamic', '动态分辨率', true)}
 ${row('sens', '鼠标灵敏度', 1, 0.2, 3, 0.1)}
 ${row('fov', '行走视角 °', 64, 40, 92)}
 ${check('bob', '行走起伏', true)}
 ${check('comfort', '舒适模式')}
 ${row('master', '主音量', 58, 0, 100)}
 ${row('air', '环境', 70, 0, 100)}
 ${row('score', '音乐', 54, 0, 100)}
 <button id="screen">切换全屏　${full}</button>
 <p>WASD 移动　 Shift 加速　 E / 左键 互动<br>F 摄影　 M 导览　 H 界面　 R 复位　 I 性能</p>
 <button class="primary" id="back">返回</button>
 <button id="quit">回到首页</button>
 </div>
 </aside>
</div>
<pre id="debug" hidden></pre><div id="white"></div><div id="notice" hidden></div>
`,
)
export function map(id: number, marks: Set<number>, jump: (id: number) => void) {
  $('route').innerHTML = rooms
    .slice(0, 8)
    .map(
      (r, i) =>
        `<button class="${id === i ? 'here' : ''}"><i>0${i}</i><strong>${r[1]}</strong><span>${r[2]}</span><b>${marks.has(i) ? '●' : '○'}</b></button>`,
    )
    .join('')
  Array.from($('route').children).forEach((el, i) => el.addEventListener('click', () => jump(i)))
  $('progress').textContent =
    '已点亮 ' + marks.size + ' / 7　' + (marks.size === 7 ? '回到序厅水池中央' : '○ 未发现　 ● 已发现')
}
export const inp = (id: string) => $(id) as HTMLInputElement
export const val = (id: string) => +inp(id).value
export const index = (id: string) => ($(id) as HTMLSelectElement).selectedIndex
export const show = (id: string, on: boolean) => ($(id).hidden = !on)
for (const el of document.querySelectorAll<HTMLInputElement>('input[type=range]')) {
  const update = () => (el.nextElementSibling!.textContent = el.value)
  el.addEventListener('input', update)
  update()
}
let delay = 0
export function notice(msg: string) {
  clearTimeout(delay)
  $('notice').textContent = msg
  show('notice', true)
  delay = window.setTimeout(() => show('notice', false), 2800)
}
