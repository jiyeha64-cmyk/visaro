// 비자로 AI 안내원(파란 호랑이): 화면 오른쪽 아래에서 먼저 말을 걸고, 누르면 대화창이 열린다.
// 사용자의 말로 체류자격만 찾아 준다. 서류 목록과 이후 질문은 앱의 버튼과 규칙이 맡는다. 
// 데스크톱 앱: 학습한 AI가 말을 알아듣는다. / 웹사이트: AI가 없어서 버튼으로만 묻고 목록으로 안내한다.
(() => {
  if (!window.visaroApp) return;
  const AI = window.visaroAI || null;
  const LANGS = ['ko', 'en', 'zh', 'ja'];
  const li = () => Math.max(0, LANGS.indexOf(document.documentElement.lang));
  const TX = {
    title: ['안녕하세요! 어떤 상황인지 말해 주세요', 'Hello! Tell me about your situation', '您好！请告诉我您的情况', 'こんにちは！状況を教えてください'],
    hi: ['맞는 체류자격을 찾아 드릴게요.', 'I will find the visa status that fits.', '我来帮您查找合适的滞留资格。', '合う在留資格をお探しします。'],
    sub: ['AI 안내예요. 이름, 여권번호 같은 개인정보는 쓰지 마세요.', 'AI guide. Do not enter names, passport numbers or other personal details.', 'AI向导。请勿输入姓名、护照号码等个人信息。', 'AI案内です。氏名や旅券番号などの個人情報は入力しないでください。'],
    ph: ['예: E-9로 일하는데 연장할래요', 'e.g. I want to extend my E-9', '例：我持E-9工作，想延期', '例：E-9を延長したいです'],
    name: ['비자로 AI 안내원', 'Visaro AI guide', 'Visaro AI向导', 'ビザロAI案内員'],
    open: ['AI 안내원과 대화하기', 'Chat with the AI guide', '与AI向导对话', 'AI案内員と話す'],
    close: ['닫기', 'Close', '关闭', '閉じる'],
    again: ['처음부터', 'Start over', '重新开始', '最初から'],
    cic: ['해외체류 계산기', 'Stay calculator', '停留时间计算', '滞在期間の計算'],
    calc: ['해외 체류기간 계산', 'Overseas stay calculator', '境外停留时间计算', '海外滞在期間の計算'],
    wname: ['비자로 안내원', 'Visaro guide', 'Visaro向导', 'ビザロ案内員'],
    wtitle: ['안녕하세요! 두 가지만 골라 주세요', 'Hello! Just pick two things', '您好！请选择两项', 'こんにちは！2つだけ選んでください'],
    whi: ['맞는 체류자격 목록을 보여 드릴게요.', 'I will show the visa types that may fit.', '我会为您显示合适的资格列表。', '合う在留資格の一覧をお見せします。'],
    wopen: ['안내원에게 물어보기', 'Ask the guide', '咨询向导', '案内員に聞く'],
    wgo: ['목록 보기', 'Show list', '查看列表', '一覧を見る'],
    w1: ['어떤 비자인지 헷갈리세요? 저를 눌러 보세요!', 'Not sure which visa? Tap me!', '不确定是哪种签证？点我试试！', 'どのビザか迷っていますか？私を押してください！'],
    b1: ['어떤 비자인지 헷갈리세요? 저에게 말로 물어보세요!', 'Not sure which visa? Just ask me!', '不确定是哪种签证？直接问我吧！', 'どのビザか迷っていますか？私に聞いてください！'],
    b3: ['AI가 맞는 체류자격을 찾아 드려요.', 'I use AI to find the visa status that fits.', '我用AI帮您查找合适的滞留资格。', 'AIで合う在留資格をお探しします。'],
    bq: ['질문에 답하면 필요한 서류를 보여 드려요.', 'Answer the questions and I will show your documents.', '回答问题后，就会显示所需材料。', '質問に答えると必要な書類をお見せします。'],
    bd: ['서류 목록이 나왔어요! 준비한 것부터 체크해 보세요.', 'Your document list is ready! Tick off what you have.', '材料清单已生成！请勾选已准备好的。', '書類リストができました！準備できたものからチェックしましょう。'],
    did: ['AI가 한 일', 'What the AI did', 'AI执行的步骤', 'AIがしたこと'],
    s1: ['말씀하신 내용을 읽었어요', 'Read your message', '已阅读您的描述', '内容を読みました'],
    s2: ['체류자격 후보를 찾았어요: {c}', 'Found candidates: {c}', '找到候选资格：{c}', '候補を見つけました：{c}'],
    s3: ['판단 결과: {c}', 'Result: {c}', '判断结果：{c}', '判断結果：{c}'],
    s4: ['정보가 더 필요하다고 판단했어요', 'Decided more information is needed', '判断还需要更多信息', '情報がもっと必要と判断しました'],
    go: ['찾기', 'Find', '查找', '探す'],
    wait: ['맞는 체류자격을 찾고 있어요…', 'Finding the matching status…', '正在查找合适的滞留资格…', '合う在留資格を探しています…'],
    found: ['이 자격이 맞나요?', 'Is this the right one?', '是这个资格吗？', 'この資格で合っていますか？'],
    stay: ['체류 민원 (한국에서 등록·연장·변경)', 'Residence services (register, extend or change in Korea)', '滞留业务（在韩国登录·延期·变更）', '在留手続き（韓国で登録・延長・変更）'],
    visa: ['비자 발급 (해외에서 신청)', 'Visa application (from abroad)', '签证申请（在海外）', 'ビザ申請（海外から）'],
    yes: ['네, 맞아요', 'Yes, continue', '对，继续', 'はい、続ける'],
    no: ['아니요, 직접 고를게요', 'No, I will choose myself', '不对，我自己选', 'いいえ、自分で選びます'],
    next: ['아래에서 질문에 답하면 필요한 서류를 보여 드려요.', 'Answer the questions below to see your documents.', '请回答下方的问题，即可查看所需材料。', '下の質問に答えると、必要な書類が表示されます。'],
    ask: ['두 가지만 더 알려 주세요', 'Just two more things', '请再告诉我两点', 'あと2つ教えてください'],
    where: ['지금 어디에 있나요?', 'Where are you now?', '您现在在哪里？', '今どこにいますか？'],
    why: ['무엇 때문에 필요한가요?', 'What is it for?', '目的是什么？', '目的は何ですか？'],
    uns: ['{c}의 등록·연장·변경 안내는 아직 준비 중이에요. 외국인종합안내센터 1345에 문의해 주세요.', 'Guidance on registering, extending or changing {c} is not ready yet. Please call the Immigration Contact Center at 1345.', '{c}的登录·延期·变更指南尚在准备中，请咨询外国人综合服务中心1345。', '{c}の登録・延長・変更の案内はまだ準備中です。外国人総合案内センター1345にお問い合わせください。'],
    list: ['아래 목록에서 맞는 자격을 골라 주세요.', 'Please choose your status from the list below.', '请从下方列表中选择合适的资格。', '下の一覧から合う資格を選んでください。'],
    err: ['AI에 연결하지 못했어요. Ollama 앱이 켜져 있는지 확인하거나, 아래 목록에서 직접 골라 주세요.', 'Could not reach the AI. Check that Ollama is running, or choose from the list below.', '无法连接AI。请确认Ollama已启动，或从下方列表中选择。', 'AIに接続できませんでした。Ollamaが起動しているか確認するか、下の一覧から選んでください。'],
  };
  // [표시할 말, AI에게 덧붙일 말]
  const WHERE = [
    ['stay', ['한국에 있어요', 'In Korea', '在韩国', '韓国にいます'], ['지금 한국에 살고 있어요.', 'I live in Korea now.', '我现在住在韩国。', '今韓国に住んでいます。']],
    ['visa', ['해외에 있어요', 'Outside Korea', '在海外', '海外にいます'], ['지금 해외에 있고 한국에 가려고 해요.', 'I am abroad now and want to go to Korea.', '我现在在海外，想去韩国。', '今海外にいて、韓国に行きたいです。']],
  ];
  const WHY = [
    ['study', ['공부·연수', 'Study', '学习', '留学・研修'], ['목적은 공부예요.', 'The purpose is study.', '目的是学习。', '目的は勉強です。']],
    ['work', ['일·사업', 'Work', '工作', '仕事'], ['목적은 일이에요.', 'The purpose is work.', '目的是工作。', '目的は仕事です。']],
    ['fam', ['결혼·가족', 'Marriage or family', '结婚·家庭', '結婚・家族'], ['한국인과 결혼했거나 가족 때문이에요.', 'It is for marriage or family.', '因为结婚或家庭。', '結婚または家族のためです。']],
    ['kor', ['재외동포', 'Overseas Korean', '海外同胞', '在外同胞'], ['저는 재외동포예요.', 'I am an overseas Korean.', '我是海外同胞。', '私は在外同胞です。']],
    ['short', ['관광·짧은 방문', 'Short visit', '旅游·短期访问', '観光・短期訪問'], ['관광이나 짧은 방문이에요.', 'It is a short visit or tourism.', '是旅游或短期访问。', '観光や短期訪問です。']],
    ['etc', ['워킹홀리데이·기타', 'Working holiday, other', '打工度假·其他', 'ワーホリ・その他'], ['워킹홀리데이 같은 다른 목적이에요.', 'Another purpose, such as a working holiday.', '打工度假等其他目的。', 'ワーキングホリデーなど他の目的です。']],
  ];
  const t = (k, o) => { let s = TX[k][li()]; for (const x in o || {}) s = s.replace('{' + x + '}', o[x]); return s; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };

  const css = el('style');
  css.textContent = `
.fabw{display:none!important}
.cic{position:fixed;left:24px;bottom:18px;z-index:50;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0;border:0;background:none;color:#14305A;font:inherit;cursor:pointer;transition:transform .3s,opacity .3s}
.cic svg{display:block;filter:drop-shadow(0 6px 10px rgba(20,48,90,.22));width:84px;height:104px;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}.cic:hover svg{transform:translateY(-6px) rotate(-3deg)}.cic:active svg{transform:scale(.95)}
.cic span{max-width:150px;padding:5px 13px;border:0;border-radius:999px;background:#1F5FD8;color:#fff;box-shadow:0 4px 10px rgba(31,95,216,.35);font-size:15px;font-weight:800;line-height:1.35;text-align:center}
.cic:focus-visible,.ag :focus-visible{outline:3px solid #1F5FD8;outline-offset:2px;border-radius:14px}body.calc-open .cic{display:none}
@media(max-width:1420px){.cic{left:12px;bottom:12px}.cic svg{width:56px;height:69px}.cic span{font-size:13px;padding:3px 9px}}
#sec3{left:28px!important;right:auto!important;transform-origin:0 100%!important}
.ag{position:fixed;right:20px;bottom:14px;z-index:50;display:flex;flex-direction:column;align-items:flex-end;pointer-events:none;color:#1e2124}
.ag>*{pointer-events:auto}body.calc-open .ag{display:none}
.ag-t{position:relative;width:138px;height:168px;padding:0;border:0;background:none;cursor:pointer}
.ag-t::before{content:"";position:absolute;left:20px;right:20px;bottom:0;height:14px;border-radius:50%;background:rgba(20,48,90,.2);animation:agShadow 2.6s ease-in-out infinite}
.ag-t img{position:absolute;inset:0;width:100%;height:162px;object-fit:contain;object-position:center bottom;transform-origin:50% 100%;animation:agIdle 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(20,48,90,.22))}
.ag-t i{position:absolute;right:0;top:14px;padding:2px 10px;border-radius:999px;border:2px solid #fff;background:#1F5FD8;color:#fff;font:800 14px/1.5 inherit;font-style:normal;font-size:14px;font-weight:800;box-shadow:0 4px 10px rgba(31,95,216,.35)}
.ag-t:hover img,.ag.ag-hop .ag-t img{animation:agHop .7s cubic-bezier(.3,1.4,.5,1)}
.ag.ag-bow .ag-t img,.ag.ag-bow .ag-t:hover img{animation:none}
.ag.ag-busy .ag-t img{animation:agThink 1s ease-in-out infinite}.ag.ag-busy .ag-t i{animation:agPulse 1s ease-in-out infinite}
@keyframes agIdle{0%,100%{transform:none}50%{transform:translateY(-7px) rotate(1.5deg)}}
@keyframes agShadow{50%{transform:scaleX(.82);opacity:.6}}
@keyframes agHop{0%{transform:scale(1.06,.92)}35%{transform:translateY(-26px) rotate(-5deg)}60%{transform:translateY(-8px) rotate(5deg)}80%{transform:scale(1.04,.95)}100%{transform:none}}
@keyframes agThink{0%,100%{transform:rotate(-3deg)}50%{transform:translateY(-6px) rotate(3deg)}}
@keyframes agPulse{50%{transform:scale(1.18)}}
.ag-tip{position:relative;max-width:270px;margin:0 6px 10px 0;padding:13px 17px;border:2px solid #1F5FD8;border-radius:20px 20px 6px 20px;background:#fff;color:#14305A;font:inherit;font-size:15px;font-weight:700;line-height:1.5;text-align:left;cursor:pointer;box-shadow:0 10px 24px rgba(31,95,216,.2);transform-origin:90% 100%;animation:agPop .45s cubic-bezier(.2,1.4,.4,1)}
.ag-tip[hidden],.ag-p[hidden]{display:none}
/* 서류 목록을 읽는 동안에는 호랑이와 계산기를 작게 */
.ag-t,.cic{transition:width .3s,height .3s}body.reading .ag:not(.ag-open) .ag-tip{display:none}body.reading .ag:not(.ag-open) .ag-t{width:72px;height:88px}body.reading .ag:not(.ag-open) .ag-t img{height:84px}body.reading .ag:not(.ag-open) .ag-t i{top:2px;right:-6px;font-size:11px;padding:1px 7px}@media(max-width:1100px){body.reading .cic{display:none}}body.reading .cic svg{width:44px;height:54px}body.reading .cic span{font-size:12px;padding:2px 8px}
@keyframes agPop{from{opacity:0;transform:scale(.5) translateY(16px)}}
.ag-p{width:400px;max-width:calc(100vw - 40px);max-height:calc(100vh - 210px);margin-bottom:8px;display:flex;flex-direction:column;overflow:hidden;border:1.5px solid #CFE0F7;border-radius:24px;background:#F3F7FD;box-shadow:0 20px 50px rgba(20,48,90,.28);transform-origin:90% 100%;animation:agPop .35s cubic-bezier(.2,1.2,.4,1)}
.ag-h{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 18px;background:#1F5FD8;color:#fff}.ag-h div{flex:1;min-width:0}.ag-h b{display:block;font-size:17px;line-height:1.35}
.ag-h button{min-height:36px;padding:4px 12px;border:1px solid rgba(255,255,255,.6);border-radius:999px;background:none;color:#fff;font:inherit;font-size:13px;cursor:pointer}.ag-h button:hover{background:#1A4FB8}.ag-h button:focus-visible{outline-color:#fff}
.ag-l{flex:1;min-height:90px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
.ag-m{max-width:90%;align-self:flex-start;padding:12px 15px;border-radius:6px 18px 18px 18px;background:#fff;border:1px solid #DCE8F8;font-size:15px;line-height:1.5;animation:agPop .3s ease-out;transform-origin:0 0}
.ag-m.me{align-self:flex-end;border-radius:18px 18px 6px 18px;background:#1F5FD8;border-color:#1F5FD8;color:#fff;transform-origin:100% 100%}
.ag-m p{margin:0 0 4px}.ag-m p:last-child{margin:0}.ag-m .big{font-size:19px;font-weight:700;color:#0b2d6b;line-height:1.4}.ag-m .lab{font-size:14px;font-weight:700;margin-top:10px}
.ag-s{align-self:stretch;max-width:none;background:#EAF2FF;border-radius:14px;font-size:14px}.ag-s b{display:block;color:#1F5FD8;margin-bottom:4px}.ag-s ol{list-style:none;margin:0;padding:0}
.ag-s li{position:relative;padding:2px 0 2px 24px;animation:agIn .35s ease both}.ag-s li::before{content:"✓";position:absolute;left:2px;color:#1F5FD8;font-weight:800}
@keyframes agIn{from{opacity:0;transform:translateX(-8px)}}
.ag-off{visibility:hidden}.ag-caret{border-right:2px solid #1F5FD8;margin-right:-2px}
.ag-d{display:flex;gap:5px;align-items:center}.ag-d span{margin-left:6px}.ag-d i{width:8px;height:8px;border-radius:50%;background:#1F5FD8;animation:agDot 1s infinite}.ag-d i:nth-child(2){animation-delay:.15s}.ag-d i:nth-child(3){animation-delay:.3s}
@keyframes agDot{40%{transform:translateY(-5px)}80%{transform:none}}
.ag-r{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ag-r button{min-height:40px;padding:4px 14px;border-radius:999px;border:1.5px solid #CFE0F7;background:#fff;color:#1e2124;font:inherit;font-size:14px;cursor:pointer}
.ag-r button:hover{border-color:#1F5FD8}.ag-r button.pri,.ag-r button[aria-pressed=true]{background:#1F5FD8;border-color:#1F5FD8;color:#fff;font-weight:700}.ag-r button:disabled{opacity:.5;cursor:default}
.ag-f{display:flex;gap:8px;padding:12px 14px 4px;background:#fff;border-top:1px solid #DCE8F8}.ag-f input{flex:1;min-width:0;min-height:46px;padding:6px 16px;border:1.5px solid #9DB9E2;border-radius:999px;background:#fff;color:inherit;font:inherit;font-size:15px}
.ag-f button{flex:none;min-height:46px;padding:4px 18px;border:0;border-radius:999px;background:#1F5FD8;color:#fff;font:inherit;font-weight:700;cursor:pointer}.ag-f button:disabled{opacity:.5}
.ag-f[hidden],.ag-n[hidden]{display:none}.ag{transition:transform .3s,opacity .3s}
@media(max-width:640px){body.scrolling .ag:not(.ag-open){transform:translateY(120%);opacity:0;pointer-events:none}}
.ag-n{margin:0;padding:2px 18px 12px;background:#fff;font-size:13px;color:#555c66}
@media(max-width:640px){#sec3{left:12px!important}.cic{left:10px;bottom:10px}.cic svg{width:62px;height:77px}.cic span{font-size:13px;padding:3px 10px}body.scrolling .cic{transform:translateY(130%);opacity:0;pointer-events:none}.ag{right:10px;bottom:8px}.ag-t{width:104px;height:128px}.ag-t img{height:124px}.ag-tip{max-width:220px;font-size:14px}.ag-p{max-width:calc(100vw - 20px);max-height:calc(100vh - 156px)}}
@media(prefers-reduced-motion:reduce){.cic svg{transition:none}.ag *,.ag *::before,.ag{animation:none!important}}`;
  document.head.append(css);

  // ── 해외 체류기간 계산기: 화면 왼쪽 아래의 계산기 아이콘 ──
  const cbn = el('button', 'cic'), cB = el('span');
  cbn.type = 'button'; cbn.dataset.go = 'sec3';
  cbn.innerHTML = '<svg viewBox="0 0 84 104" aria-hidden="true"><defs><linearGradient id="cicG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DB9FB"/><stop offset="1" stop-color="#5B93F2"/></linearGradient></defs><rect x="4" y="5" width="76" height="96" rx="20" fill="#3A72D8"/><rect x="4" y="2" width="76" height="95" rx="20" fill="url(#cicG)"/><rect x="13" y="15" width="58" height="27" rx="9" fill="#fff"/><text x="63" y="35" text-anchor="end" font-size="18" font-weight="900" fill="#1F5FD8">6</text><rect x="13" y="51" width="16" height="10.5" rx="5" fill="#FFC9C4"/><rect x="34" y="51" width="16" height="10.5" rx="5" fill="#fff"/><rect x="55" y="51" width="16" height="10.5" rx="5" fill="#fff"/><rect x="13" y="65" width="16" height="10.5" rx="5" fill="#fff"/><rect x="34" y="65" width="16" height="10.5" rx="5" fill="#fff"/><rect x="55" y="65" width="16" height="10.5" rx="5" fill="#fff"/><rect x="13" y="79" width="16" height="10.5" rx="5" fill="#fff"/><rect x="34" y="79" width="16" height="10.5" rx="5" fill="#fff"/><rect x="55" y="79" width="16" height="10.5" rx="5" fill="#14305A"/></svg>';
  cbn.append(cB); document.body.append(cbn);

  // ── 호랑이와 대화창 ──
  const ag = el('div', 'ag'), panel = el('section', 'ag-p'), head = el('div', 'ag-h'), hb = el('div'), hn = el('b');
  const log = el('div', 'ag-l'), form = el('form', 'ag-f'), input = el('input'), go = el('button'), note = el('p', 'ag-n');
  const tiger = el('button', 'ag-t'), face = el('img'), tip = btn('ag-tip', '', () => toggle(true));
  const again = btn('', '', () => { if (!busy) start(); }), x = btn('', '✕', () => { toggle(false); tiger.focus(); });
  hb.append(hn); head.append(hb, again, x); form.append(input, go); panel.append(head, log, form, note);
  tiger.type = 'button'; face.alt = ''; tiger.append(face); if (AI) tiger.append(el('i', '', 'AI')); else { form.hidden = true; note.hidden = true; } tiger.onclick = () => toggle(panel.hidden);
  panel.id = 'agPanel'; panel.hidden = true; tip.hidden = true; tiger.setAttribute('aria-controls', 'agPanel');
  log.setAttribute('role', 'log'); input.type = 'text'; input.maxLength = 300; go.type = 'submit';
  ag.append(panel, tip, tiger); document.body.append(ag);

  let busy = false, tipKey = null, tipTimer = 0, round = 0;
  // 인사 동작: bow_0~8.png을 차례로 보여 준다 [그림 번호, 보여 줄 시간(ms)]
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cells = Array.from({ length: 9 }, (_, i) => { const m = new Image(); m.src = `bow_${i}.png`; return m; });
  const BOW = [[0, 380], [1, 200], [2, 75], [3, 75], [4, 110], [5, 620], [6, 85], [7, 85], [8, 200], [1, 0]];
  let playId = 0, now = '', rest = 0;
  const cell = (i) => { face.src = cells[i].src; };
  const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
  async function bow(talkMs = 0) {
    const id = ++playId; clearTimeout(rest); if (calm) return cell(1);
    ag.classList.add('ag-bow');
    for (const [i, ms] of BOW) { cell(i); await nap(ms); if (id !== playId) return; }
    ag.classList.remove('ag-bow'); if (talkMs) await mouth(talkMs, id); if (id === playId) relax();
  }
  async function mouth(ms, id) {                 // 말하는 동안 입을 벌렸다 다문다
    for (let t0 = 0, open = false; t0 < ms && id === playId; t0 += 150, open = !open) { cell(open ? 1 : 8); await nap(150); }
  }
  async function talk(ms) { const id = ++playId; clearTimeout(rest); ag.classList.remove('ag-bow'); if (!calm) await mouth(ms, id); if (id === playId) relax(); }
  function relax() { cell(1); rest = setTimeout(() => { if (now === 'hello') bow(); }, 20000); }   // 가끔 다시 인사
  const pose = (p, talkMs) => {
    now = p; if (p === 'hello') return bow(talkMs);
    playId++; clearTimeout(rest); ag.classList.remove('ag-bow'); face.src = `pose_${p}.png`;
  };
  const hop = () => { if (ag.classList.contains('ag-bow')) return; ag.classList.remove('ag-hop'); void ag.offsetWidth; ag.classList.add('ag-hop'); };
  face.addEventListener('animationend', () => ag.classList.remove('ag-hop'));
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const goTo = (id) => setTimeout(() => ((id === 'pick' && innerWidth <= 640 && document.querySelector('#pick .panel')) || document.getElementById(id)).scrollIntoView({ behavior: smooth, block: 'start' }), 160);

  // 말풍선: 대화창이 닫혀 있을 때 호랑이가 먼저 말을 건다
  const hush = () => { tip.hidden = true; tipKey = null; };
  function speak(key, p, ms) {
    if (!panel.hidden) return;
    clearTimeout(tipTimer); tip.hidden = true; void tip.offsetWidth;
    tipKey = key; tip.textContent = t(key); tip.hidden = false;
    if (p === 'talk') { now = 'hello'; talk(1800); } else { pose(p, 1500); hop(); }
    // 넓은 화면에서는 안내 말풍선을 계속 띄우고, 휴대폰에서는 글을 가리지 않게 가끔만 띄운다
    tipTimer = setTimeout(() => { if (innerWidth > 640) return AI || key !== 'w1' ? invite() : undefined; hush(); if (round < 6) tipTimer = setTimeout(invite, 7000); }, ms);
  }
  const invite = () => { if (document.querySelector('.two.fin')) { hush(); clearTimeout(tipTimer); tipTimer = setTimeout(invite, 2000); return; } /* 서류 목록을 읽는 동안에는 말풍선이 가리지 않게 쉬어요 */ const [k, p] = (AI ? [['b1', 'hello'], ['b3', 'talk']] : [['w1', 'hello']])[AI ? round % 2 : 0]; round++; speak(k, p, 10000); };

  function toggle(open) {
    panel.hidden = !open; ag.classList.toggle('ag-open', open); tiger.setAttribute('aria-expanded', open); clearTimeout(tipTimer); hush();
    if (open) { if (!log.children.length) start(); else hop(); if (AI) input.focus({ preventScroll: true }); else x.focus({ preventScroll: true }); } else { now = 'hello'; talk(0); tipTimer = setTimeout(invite, 2500); }
  }
  const down = (m) => { log.scrollTop = Math.max(0, Math.min(log.scrollHeight, m.offsetTop - log.offsetTop - 12)); };
  const msg = (cls, fill) => { const m = el('div', 'ag-m ' + cls); fill(m); log.append(m); down(m); return m; };
  const say = (m, text, cls) => m.append(el('p', cls, text));
  // 타자기 효과: 남은 글자는 투명하게 자리만 잡아 둬서 말풍선 크기가 흔들리지 않는다
  function type(m, text, cls) {
    const p = el('p', cls), on = el('span'), off = el('span', 'ag-off', text); p.append(on, off); m.append(p);
    return async () => {
      if (smooth === 'auto') { p.textContent = text; return; }
      const cs = [...text], ms = li() === 1 ? 24 : 48; on.className = 'ag-caret';
      for (let i = 1; i <= cs.length && p.isConnected; i++) { on.textContent = cs.slice(0, i).join(''); off.textContent = cs.slice(i).join(''); await new Promise((ok) => setTimeout(ok, ms)); }
      p.textContent = text;
    };
  }
  const freeze = () => log.querySelectorAll('.ag-r button:not(.keep)').forEach((b) => { b.disabled = true; });   // 지난 질문의 버튼은 잠근다
  const row = (m, ...bs) => { const r = el('div', 'ag-r'); r.append(...bs); m.append(r); return r; };

  function start() {
    log.replaceChildren(); pose('hello', 900);
    msg('', (m) => { const a = type(m, t(AI ? 'title' : 'wtitle'), 'big'), b = type(m, t(AI ? 'hi' : 'whi')); log.setAttribute('aria-busy', 'true');
      (async () => { await new Promise((ok) => setTimeout(ok, 350)); await a(); await b(); if (m.isConnected) log.setAttribute('aria-busy', 'false'); })();
      row(m, btn('keep', t('calc'), () => document.getElementById('calcFab').click())); });
    if (!AI) askView('');
  }
  function steps(r, text) {                      // AI가 실제로 거친 단계만 보여 준다
    const list = [t('s1')];
    (r.steps || []).forEach((s) => { if (s.tool === 'find' && s.codes.length) list.push(t('s2', { c: s.codes.join(', ') })); });
    list.push(r.code ? t('s3', { c: visaroApp.name(r.service || 'visa', r.code) }) : t('s4'));
    msg('ag-s', (m) => { m.append(el('b', '', t('did'))); const ol = el('ol');
      list.forEach((s, i) => { const l = el('li', '', s); l.style.animationDelay = i * 0.25 + 's'; ol.append(l); }); m.append(ol); });
  }
  function toList(service, purpose) {
    visaroApp.purpose(service, purpose); pose('doc'); msg('', (m) => say(m, t('list'))); goTo('pick');
  }
  function askView(text) {                       // 정보가 부족할 때: AI가 지어낸 질문 대신 정해진 버튼으로 묻기
    let w = null, y = null; if (AI) pose('think');
    msg('', (m) => {
      if (AI) say(m, t('ask'), 'big');
      const next = btn('pri', t(AI ? 'go' : 'wgo'), () => (AI ? run : pickList)(`${text} ${w[2][li()]} ${y[2][li()]}`, [w[0], y[0]], `${w[1][li()]} · ${y[1][li()]}`));
      const group = (title, items, set) => {
        say(m, title, 'lab');
        const r = row(m, ...items.map((it) => { const b = btn('', it[1][li()], () => { set(it); [...r.children].forEach((c) => c.setAttribute('aria-pressed', c === b)); next.disabled = !(w && y); }); b.setAttribute('aria-pressed', 'false'); return b; }));
      };
      group(t('where'), WHERE, (v) => { w = v; }); group(t('why'), WHY, (v) => { y = v; });
      next.disabled = true; row(m, next).style.marginTop = '14px';
    });
  }
  function handle(r, text, hint) {
    if (!r || !['choose', 'unsupported', 'ask'].includes(r.type)) { pose('sorry'); return msg('', (m) => say(m, t('err'))); }
    steps(r, text); hop();
    if (r.type === 'unsupported') { pose('sorry'); return msg('', (m) => say(m, t('uns', { c: visaroApp.name('visa', r.code) }))); }
    if (r.type === 'ask') return hint ? toList(hint[0], hint[1]) : askView(text);   // 두 번째도 모르면 목록으로
    pose('point');
    msg('', (m) => {
      say(m, t('found')); say(m, visaroApp.name(r.service, r.code), 'big'); say(m, t(r.service));
      row(m, btn('pri', t('yes'), () => {
        freeze();
        if (!visaroApp.pick(r.service, r.code)) return toList(r.service, hint ? hint[1] : null);
        msg('', (n) => say(n, t('next'))); toggle(false); goTo('sec2'); speak('bq', 'cheer', 8000);
      }), btn('', t('no'), () => { freeze(); toList(r.service, hint ? hint[1] : null); }));
    });
  }
  function pickList(_text, hint, shown) {        // 웹사이트: AI 없이 고른 목적의 목록을 바로 보여 준다
    freeze(); msg('me', (m) => say(m, shown)); toList(hint[0], hint[1]);
    setTimeout(() => { log.replaceChildren(); toggle(false); }, 1400);
  }
  async function run(text, hint, shown) {
    text = text.trim(); if (!text || busy) return;
    busy = true; go.disabled = true; again.disabled = true; freeze(); input.value = '';
    msg('me', (m) => say(m, shown || text)); pose('think'); ag.classList.add('ag-busy');
    const wait = msg('', (m) => { m.classList.add('ag-d'); m.append(el('i'), el('i'), el('i'), el('span', '', t('wait'))); });
    let r; try { r = await visaroAI.ask(text); } catch { r = null; }
    wait.remove(); ag.classList.remove('ag-busy'); busy = false; go.disabled = false; again.disabled = false; handle(r, text, hint);
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden && !document.body.classList.contains('calc-open')) { toggle(false); tiger.focus(); } });

  // 서류 목록이 완성되면 호랑이가 알려 준다
  const slip = document.getElementById('slip'); let had = false;
  new MutationObserver(() => { const has = slip.classList.contains('has'); if (has && !had) speak('bd', 'cheer', 9000); had = has; })
    .observe(slip, { attributes: true, attributeFilter: ['class'] });

  const labels = () => {
    cB.textContent = t('cic');
    hn.textContent = t(AI ? 'name' : 'wname'); again.textContent = t('again'); x.setAttribute('aria-label', t('close'));
    input.placeholder = t('ph'); input.setAttribute('aria-label', t('title')); go.textContent = t('go'); note.textContent = t('sub');
    tiger.setAttribute('aria-label', t(AI ? 'open' : 'wopen')); if (tipKey) tip.textContent = t(tipKey);
    if (log.children.length && !busy) start();
  };
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  labels(); now = 'hello'; relax(); tipTimer = setTimeout(invite, 1200);
})();
