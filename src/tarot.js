(() => {
  'use strict';

  // Major Arcana in the Rider–Waite–Smith order. Each entry has two readings and a prompt.
  const deck = [
    ['愚人','THE FOOL','✧','新的旅程正在展开。带着好奇试出第一步，允许自己边走边学。','想离开原地和准备好出发是两回事。先给冲动加一道安全检查。','哪个小尝试即使失败也能带来收获？'],
    ['魔术师','THE MAGICIAN','✦','盘点手中的工具、人脉和技能。把一个念头变成看得见的行动。','技巧如果只用来证明自己，很容易偏离目标。检查承诺与能力是否相称。','你已经拥有哪样资源，却一直没有使用？'],
    ['女祭司','THE HIGH PRIESTESS','☾','给内心一点安静。没有人催促时，留意反复出现的感受。','直觉与忧虑有时听起来很像。用可验证的信息帮助自己分辨。','哪条感受值得记录，哪条推测需要核实？'],
    ['皇后','THE EMPRESS','❋','把时间给值得滋养的事。休息、照顾和耐心同样能带来生长。','过度照料可能变成消耗。留意自己是否也得到了支持。','如果今天给自己一点照顾，具体会是什么？'],
    ['皇帝','THE EMPEROR','♜','通过边界、节奏和规则给局面一个稳定支点。','规则太多会让事情失去弹性。看看哪道限制已经过时。','哪条清晰的边界能帮你减少反复？'],
    ['教皇','THE HIEROPHANT','✚','向可信的前辈或成熟方法取经，再思考如何用于自己的处境。','习惯遵循的答案未必适合当下。允许自己质询它的适用范围。','你想保留哪条经验，又想重新检验哪条？'],
    ['恋人','THE LOVERS','♡','把选择放回你的价值观里看。坦诚交流能帮助双方理解彼此的取舍。','行动和价值观可能不同步。留意讨好或回避是否正在代替决定。','你最不愿牺牲的原则是哪一个？'],
    ['战车','THE CHARIOT','✥','确定方向后集中力量，让相互拉扯的需求服务于同一个目标。','越急着掌控，越容易忽略路况。重新判断速度与方向哪项更重要。','你能暂停哪件分散注意力的事？'],
    ['力量','STRENGTH','∞','温和而坚定地面对难处。稳定的回应往往比施压更有效。','疲惫可能让坚持变成硬撑。留一条求助或休息的出口。','面对这件事，什么叫做温和而坚定？'],
    ['隐士','THE HERMIT','✷','暂时拉开距离，给自己一段安静的时间来厘清真正的问题。','独处太久可能变成隔绝。试着把一小部分困惑说给可信的人听。','安静下来之后，哪个问题最值得问？'],
    ['命运之轮','WHEEL OF FORTUNE','✺','看见周期和变化，把精力放到眼下可以调整的部分。','局面可能暂时卡住。辨别是时机未到，还是旧做法需要换一换。','你能控制和无法控制的分别是什么？'],
    ['正义','JUSTICE','⚖','查清事实和责任。用同一套标准衡量自己和他人的选择。','判断里可能混入偏见或遗漏。补齐信息再下结论。','如果由旁观者来看，最容易被你忽略的事实是什么？'],
    ['倒吊人','THE HANGED MAN','◇','短暂停顿能腾出观察的空间。试着从相反的位置看同一件事。','拖延太久会让停顿失去意义。给观察安排一个截止点。','有哪些信息足够你做一个小决定？'],
    ['死神','DEATH','❈','辨认哪些阶段已经结束，把力气留给能够继续生长的事。','留恋会让过渡比预期更慢。试着从最容易放下的一项开始。','你结束什么之后，才能腾出新的空间？'],
    ['节制','TEMPERANCE','≈','在两种需求之间找一个可持续的比例，让改变循序渐进。','极端补偿容易带来下一次失衡。恢复最简单的日常节奏。','哪个小调整能被你连续维持一周？'],
    ['恶魔','THE DEVIL','♢','看见反复牵制你的欲望或习惯，尤其是立刻有奖赏的那一种。','你已开始看见束缚的形状。接下来可以试一次具体的边界练习。','什么短期好处最容易换走你的长期自由？'],
    ['高塔','THE TOWER','ϟ','突然的变化暴露了原有结构的弱点。先处理最稳妥的一步。','回避变化只会延后处理。挑一处可控的脆弱点提前修整。','局面变化时，谁或什么能给你支撑？'],
    ['星星','THE STAR','✶','给恢复留出时间。守住一件真正让你重拾希望的小事。','期待落空时可以降低目标的大小。让希望重新接上具体行动。','最近有什么不起眼的迹象，让你愿意再试一次？'],
    ['月亮','THE MOON','☽','不确定时容许信息暂时不完整。留心你把哪些感受当成了事实。','一些迷雾正在散去。记录已经确定的事，把余下的问题拆开核实。','你现在知道什么，正在猜测什么？'],
    ['太阳','THE SUN','☼','让清楚、坦率和愉快的部分被看见。也可以分享一份实在的进展。','为了显得积极而忽略疲惫，会让快乐变成负担。允许自己留一点空间。','今天最值得你庆祝的小进展是什么？'],
    ['审判','JUDGEMENT','✵','回看过去的选择，辨认哪些经验值得带到下一段路。','批评自己可能挡住复盘。用描述事实来替代定性。','如果给过去的自己写一句话，你会说什么？'],
    ['世界','THE WORLD','◎','给已完成的阶段一个收尾，看看所学能怎样带入下一次开始。','有一步还没真正收好。先定义做完的标准，再补上关键环节。','这一段经历里，你最想带走的是什么？']
  ];
  const positions = { 1: ['当下提醒'], 3: ['现状', '阻碍', '下一步'] };
  const readingNotes = [
    ["愚人启程时行囊很轻，脚边却已经是悬崖。","好奇、起步、试错","选一个成本小、今天就能完成的试验，并记下结果。","冲动、迟疑、漏看风险","写下最坏的可预见结果，给第一步设一条退出线。","是风险真的太大，还是我把不确定当成了危险？"],
    ["魔术师在台面摆齐工具，强调把手边资源变成具体成果。","技艺、资源、行动","把手上的人脉、工具和时间各列一项，选两项做出最小成果。","虚张声势、分心、工具闲置","删掉一个做不到的承诺，用同样的时间交付一个小样。","哪一步可以用成果验证，省下反复解释的时间？"],
    ["女祭司守着帷幕后的一轮月，提示目前还有一部分信息看不清。","观察、直觉、保留判断","记下两个反复出现的感受，再找一条可以核对的事实。","噪声、猜疑、压下感受","把当前判断写成事实、感受和推测三栏，分别处理。","我反复想到的线索，有多少来自观察，有多少来自担心？"],
    ["皇后身边的谷物与果实指向养育，也提醒生长需要时间。","滋养、创造、充足","今天安排一段能真正补回精力的时间，像约会一样留在日程里。","过度照顾、耗竭、创作停滞","把一项可以移交的照料任务交出去，并明确交接时间。","我照顾得最用力的地方，也在照顾我吗？"],
    ["皇帝坐在石座上，山脉与方正的座椅都强调秩序和承重。","结构、边界、责任","把一项反复争论的事务定成谁做、何时做、怎样算完成。","控制过度、僵化、责任不清","挑一条低风险的规则试着放松一周，记录它到底有没有帮助。","我在维护秩序，还是在维护控制感？"],
    ["教皇图中的拱门与钥匙指向传统、传授和进入共同体的方式。","传承、学习、共同规则","问一个有经验的人这套做法为何有效，再试用其中最适合自己的一步。","教条、求认可、独立判断","选一条默认做法，查它的原始目的，再写一个可验证的替代办法。","哪些标准是我认同的，哪些只是我习惯服从的？"],
    ["恋人彼此对望，以相连的手表现关系里的回应与选择。","连结、价值观、选择","先写下自己最重视的三件事，再和相关的人谈一件具体分歧。","价值冲突、自我压抑、关系失衡","把一个勉强答应的决定拿回来谈一次，清楚说出自己的限度。","如果没有人失望，我会做同样的选择吗？"],
    ["战车穿过夜色，前方两股力量需要同向才能走稳。","方向、推动、调度","为未来七天只定一个目标，并停掉一个与它争抢资源的行动。","失控、目标分裂、过度用力","把冲刺任务降到可交付的最小范围，给它加一次中途检查。","我更需要加速，还是重新确认方向？"],
    ["力量借人与狮子的相处表现克制和耐性。","耐心、勇气、温和约束","遇到摩擦时先停一轮，用一句话说明事实和自己的具体请求。","自我怀疑、透支、压抑","找一个可以替你分担一小步的人，提出有时间点的请求。","我把哪一类疲惫当成了意志不够强？"],
    ["隐士举灯，只照亮脚边一小段路。","独处、辨认重点、内省","留十五分钟不看外部建议，分别写下已知、未知和下一条要查的信息。","封闭、回避、孤立","把一个具体难点告诉可信的人，请对方只给一种观察。","独处以后我更清楚了，还是只是更不愿意面对？"],
    ["命运之轮上的符号绕同一轴心转动，像不同阶段的机会和约束。","周期、转机、及时调整","找出一项随环境变化的前提，决定它变动时自己先调什么。","波动、旧循环、抗拒变化","翻看上次类似经历，找出一个可以打断重复的具体环节。","这次我能提前识别什么信号？"],
    ["正义的天平与剑分别指向衡量与决断。","证据、公平、责任","先写标准，再拿同一标准去衡量自己和其他人各一项行为。","双重标准、偏见、推责","请一个不直接受益的人看你的判断依据，记录他指出的一个缺口。","当我是被衡量的人时，还会接受这套标准吗？"],
    ["倒吊人从相反方向看世界，提示暂停也可以是主动选择。","暂停、换角度、放下执念","把最卡的一步暂停到一个明确日期，用反方视角写出三行解释。","拖延、无谓牺牲、僵持","给悬而未决的一件事设截止时间，列出达到哪两条就能决定。","我现在等待的是信息，还是别人替我承担决定？"],
    ["死神画面让白玫瑰从骸骨上生长，表现结束之后腾出的空间。","收尾、更新、过渡","选一件已经完成使命的安排，列出交接、告别和腾出的时间。","留恋、过渡停滞、反复回头","先停止一项维持旧状态的低风险例行事，观察一周。","哪项安排已经结束，却还在占用我的精力？"],
    ["节制在两个容器之间调配水量，适合用来思考比例和持续性。","调和、节奏、循序渐进","给两个相冲的需求各留一段时间，执行一周后再微调。","过量、极端补偿、节奏混乱","把最容易做过头的动作减半，连续两天记录精力变化。","哪一项如果只做八成，反而能做得更久？"],
    ["恶魔与链条表现短期诱惑如何牵制长期选择。","依附、诱惑、惯性","记录触发行为的情境和即时回报，再试一种成本相同的替代。","松绑、意识觉醒、旧习反弹","为一个已经识别的触发点设阻隔，例如移除快捷入口或延后十分钟。","哪种短期舒服最容易换走我的主动权？"],
    ["高塔被闪电照亮，突变同时把原有结构的裂缝暴露出来。","突变、揭示、重建","先确认一项必须保住的资源，再列出下一条可以核实的事实。","回避变化、内在震荡、脆弱性","挑一条已知的薄弱环节，准备一个成本最低的备选方案。","如果同样的冲击再来一次，哪里最值得先加固？"],
    ["星星在广阔水面上提供一个清晰的方向。","希望、修复、愿景","选一个今天做得到的小行动来支持长远愿景，安排到具体时间。","失望、信心不足、目标遥远","把当前目标缩小到本周能看到一个进展的程度。","我能用什么微小迹象判断自己正在恢复？"],
    ["月光照见水面，却不能把塔之间的路一下照清。","未知、投射、直觉","写下两个已确认的情况和一个需要额外求证的假设。","迷雾消散、焦虑、草率定论","选一条让你最不安的推测，写下什么证据能支持或推翻它。","现在这份确定感来自更多证据，还是来自我想结束不安？"],
    ["太阳和向日葵让注意力落到可见的成长与温暖。","清楚、活力、分享","把一个真实进展讲给合适的人，并说清具体是什么帮你完成了它。","强装乐观、疲惫、低估进展","各写一件做得不错的事和一件应当休息或求助的事。","如果可以诚实记录，喜悦和辛苦分别是什么？"],
    ["审判牌的号角召唤回顾，升起的鸟群表现对下一阶段的回应。","回顾、召唤、重新选择","选一个过去的决定，写下当时掌握的信息和现在会改变的做法。","自责、抗拒回应、迟迟定性","把一句对自己的评价改写成可观察的事实，再列一项可修正的行为。","我希望从过去带走哪条经验，而不是把哪种评语带走？"],
    ["世界牌以环绕地球的花环表现整合与阶段性的完成。","完成、整合、阶段收束","为当前阶段列出完成标准、应交接的成果和一项要带走的经验。","缺少收尾、拖延交付、循环未闭合","挑一个最影响收尾的小缺口，定负责人和可以检查的完成时间。","什么具体结果出现，我就愿意承认这一阶段已经完成？"]
  ];
  const readingSources = [
    ['Joan Bunning · 大阿卡那牌义', 'https://www.learntarot.com/cards.htm'],
    ['Joan Bunning · 逆位', 'https://www.learntarot.com/less17.htm'],
    ['Joan Bunning · 牌位关系', 'https://www.learntarot.com/less16.htm']
  ];
  const key = 'holo.tarot.readings.v1';
  const illustrationFiles = Array.from({ length: 22 }, (_, i) => 'ar' + String(i).padStart(2, '0')).concat('eclipse-back', 'pack');
  const illustrations = illustrationFiles.map(name => 'assets/moonphase/' + name + '.webp');
  const select = selector => document.querySelector(selector);
  const setup = select('#tarot-setup');
  const form = setup.querySelector('form');
  const dialog = select('#tarot-dialog');
  const content = select('#tarot-content');
  const dialogTitle = select('#tarot-dialog-title');
  const feedback = select('#tarot-feedback');
  const viewReading = select('#tarot-view');
  const backToSetup = select('#tarot-back');
  const packHint = select('#pack-hint');
  const positionLabels = select('#tarot-positions');
  const hit = select('#hit');
  const foil = '<i class="holo"></i><i class="glare"></i><i class="glaze"></i>';
  const historyLink = select('#tarot-history');
  let reading = null;
  const seenSlots = new Set();

  const theme = new URLSearchParams(location.search).get('theme');
  document.body.classList.add('tarot-mode');
  document.body.dataset.tarotTheme = ['print', 'gallery'].includes(theme) ? theme : 'night';
  // CSS resolves relative URLs from the stylesheet, but the art paths start at the page.
  document.body.style.setProperty('--tarot-back-art', `url("${new URL(illustrations[22], document.baseURI)}")`);
  document.body.style.setProperty('--tarot-pack-art', 'url("' + new URL(illustrations[23], document.baseURI) + '")');
  document.body.dataset.tarotStep = 'setup';
  setup.hidden = historyLink.hidden = false;
  const preview = select('#tarot-preview');
  const previewName = select('#tarot-preview-name');
  const previewCaption = select('#tarot-preview-caption');
  select('#tarot-preview-art').src = illustrations[18];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function resetPreviewTilt() {
    for (const name of ['--tilt-x', '--tilt-y', '--px', '--py', '--hyp']) preview.style.removeProperty(name);
  }
  preview.addEventListener('pointermove', event => {
    if (still.matches || event.pointerType === 'touch') return;
    const rect = preview.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.x) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.y) / rect.height));
    preview.style.setProperty('--tilt-x', (0.5 - y) * 24 + 'deg');
    preview.style.setProperty('--tilt-y', (x - 0.5) * 30 + 'deg');
    preview.style.setProperty('--px', x * 100);
    preview.style.setProperty('--py', y * 100);
    preview.style.setProperty('--hyp', Math.min(1, Math.hypot(x - 0.5, y - 0.5) * 2));
  });
  preview.addEventListener('pointerleave', resetPreviewTilt);
  preview.addEventListener('pointercancel', resetPreviewTilt);
  preview.addEventListener('blur', resetPreviewTilt);
  still.addEventListener('change', resetPreviewTilt);
  preview.addEventListener('click', () => {
    const faceUp = preview.getAttribute('aria-pressed') === 'false';
    preview.setAttribute('aria-pressed', String(faceUp));
    previewName.textContent = faceUp ? '月亮' : '月相牌背';
    previewCaption.textContent = faceUp ? '点按回到牌背' : '点按卡片翻面';
  });
  select('.pack .front .tag').textContent = '从此撕开 ↔';
  select('.pack .front .mark').textContent = '月相塔罗';
  select('.pack .back .mark').textContent = '月相塔罗';
  select('.pack .foot.l').textContent = '大阿卡那';
  select('.pack .foot.r').textContent = '塔罗牌阵';
  select('.pack .blurb').textContent = '月相塔罗 · 大阿卡那';

  function draw(count, question) {
    const pool = deck.map((_, index) => index);
    const cards = [];
    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
      cards.push({ card: pool[i], reversed: Math.random() < .5 });
    }
    return { id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()), date: Date.now(), question, cards };
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
  }

  function readHistory() {
    const raw = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter(item => item && typeof item.id === 'string' && Number.isFinite(item.date) &&
      Math.abs(item.date) <= 8.64e15 && typeof item.question === 'string' &&
      [1, 3].includes(item.cards?.length) && Array.isArray(item.cards) &&
      item.cards.every(entry => entry && Number.isInteger(entry.card) && Boolean(deck[entry.card]) && typeof entry.reversed === 'boolean'));
  }

  function show(title) {
    dialogTitle.textContent = title;
    feedback.textContent = '';
    content.replaceChildren();
    if (!dialog.open) dialog.showModal();
    dialogTitle.focus();
    dialog.scrollTop = 0;
  }

  function readingLine(label, copy, className) {
    const line = element('p', '', className);
    line.append(element('strong', label, 'tarot-reading-label'), document.createTextNode(copy));
    return line;
  }

  function questionFocus(question) {
    if (/原因|为什么|为何|卡住|瓶颈/.test(question)) {
      return '先回想最近一次遇到这个问题的具体经过，区分你观察到的情况和你推测的原因。';
    }
    if (/要不要|该不该|是否应该|值不值得|选哪个|二选一|还是|怎么选/.test(question)) {
      return '把正在考虑的选项写下来，用同一个标准比较它们。优先查清最可能改变你判断的信息。';
    }
    if (/怎么|怎样|如何|准备|计划|安排|下一步/.test(question)) {
      return '写下你希望看到的进展，再把它缩成今天或这周能尝试的一步。';
    }
    return question
      ? '想一件和这个问题有关的近期小事。先写下发生了什么，再判断下面哪条提醒与你的经历最贴近。'
      : '可以先选一件最近在意的事，再用下面的牌意回看你的处境。';
  }

  function renderOverallReading(item) {
    const themes = item.cards.map(({ card, reversed }) => readingNotes[card][reversed ? 3 : 1].split('、')[0]);
    const next = item.cards.at(-1);
    const summary = element('section', '', 'tarot-summary');
    summary.append(
      element('h3', '整体评价'),
      element('p', questionFocus(item.question)),
      element('p', themes.length === 1
        ? '这张牌把注意力引向「' + themes[0] + '」。回想有哪件事能印证这个提醒，也留意是否有与你的处境更相符的解释。'
        : '从「' + themes[0] + '」回看现状，再检查「' + themes[1] + '」是否确实构成阻碍。如果你能在实际经历中找到对应，再用「' + themes[2] + '」思考下一步。'),
      readingLine('可以先试', readingNotes[next.card][next.reversed ? 4 : 2])
    );
    return summary;
  }

  function buildAssistantPrompt(item) {
    const cards = item.cards.map(({ card, reversed }, i) => {
      const [name, , , upright, inverse] = deck[card];
      const [, uprightThemes, uprightAction, reversedThemes, reversedAction] = readingNotes[card];
      return '- ' + positions[item.cards.length][i] + ' · ' + name + '（' + (reversed ? '逆位' : '正位') + '）'
        + '。主题为' + (reversed ? reversedThemes : uprightThemes) + '。'
        + (reversed ? inverse : upright) + ' 可参考的行动是' + (reversed ? reversedAction : uprightAction);
    });
    return [
      '请用中文帮我梳理下面的问题。把塔罗牌意当作反思线索，根据我提供的情况分析，不要把牌意当成事实或预测。',
      '我的问题（按原文引用）',
      JSON.stringify(item.question || '我还没有填写问题，请先问我想梳理哪件事。'),
      '本次牌阵 · ' + (cards.length === 1 ? '单牌指引' : '三牌探索'),
      ...cards,
      '',
      '请先用一两句话复述我想解决的问题，并分清已知事实、合理推测和需要补充的信息。如果缺少会影响结论的背景，请先问我最多三个具体问题。',
      '信息足够时，请解释各张牌的牌位和正逆位怎样对应到我的问题，指出哪些线索有用、哪些不适用。若涉及选择，请比较选项的利弊、适用条件和风险。',
      '最后给我 1–3 个可执行的下一步，说明先做什么、何时复查，以及用什么迹象判断是否需要调整。'
    ].join('\n');
  }

  function renderAssistantPrompt(item) {
    const section = element('section', '', 'tarot-summary tarot-assistant');
    const prompt = document.createElement('textarea');
    prompt.id = 'tarot-assistant-prompt';
    prompt.rows = 7;
    prompt.readOnly = true;
    prompt.value = buildAssistantPrompt(item);
    const button = element('button', '复制提示词', 'tarot-action');
    button.type = 'button';
    const status = element('p', '', 'tarot-note');
    status.setAttribute('role', 'status');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(prompt.value);
        status.textContent = '已复制，可以粘贴到你的个人助理。';
      } catch {
        prompt.focus();
        prompt.select();
        status.textContent = '已选中提示词，请使用系统的复制功能。';
      }
    });
    const label = element('label', '提示词预览', 'sr');
    label.htmlFor = prompt.id;
    section.append(
      element('h3', '用个人助理继续咨询'),
      element('p', '提示词包含本次问题和牌阵，复制后可粘贴到你的个人助理。分享前可以删去不想提供的信息。'),
      label, prompt, button, status
    );
    return section;
  }

  function renderSources() {
    const details = element('details', '', 'tarot-sources');
    const list = document.createElement('ul');
    for (const [name, href] of readingSources) {
      const link = element('a', name);
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
    }
    details.append(
      element('summary', '解读方法与资料'),
      element('p', '牌义参考 Rider–Waite–Smith 传统。逆位会提示某个主题受阻、过量或难以表达。行动建议与反思问题由月相塔罗编写，供自我反思。'),
      list
    );
    return details;
  }

  function renderReading(item, canSave) {
    show('本次解读');
    if (item.question) content.append(element('p', item.question, 'tarot-question'));
    content.append(renderOverallReading(item));
    item.cards.forEach(({ card, reversed }, i) => {
      const [name, , , upright, inverse, prompt] = deck[card];
      const [symbolism, uprightThemes, uprightAction, reversedThemes, reversedAction, reversedPrompt] = readingNotes[card];
      const section = element('section', '', 'tarot-interpretation');
      const icon = document.createElement('img');
      icon.className = 'tarot-reading-icon' + (reversed ? ' reversed' : '');
      icon.src = illustrations[card];
      icon.alt = '';
      const copy = document.createElement('div');
      copy.append(element('h3', positions[item.cards.length][i] + ' · ' + name + ' ' + (reversed ? '逆位' : '正位')));
      copy.append(
        element('p', reversed ? reversedThemes : uprightThemes, 'tarot-keywords'),
        readingLine('画面象征', symbolism),
        readingLine('这张牌的提醒', reversed ? inverse : upright),
        readingLine('可以试试', reversed ? reversedAction : uprightAction),
        readingLine('问问自己', reversed ? reversedPrompt : prompt, 'tarot-prompt')
      );
      section.append(icon, copy);
      content.append(section);
    });
    content.append(renderAssistantPrompt(item), renderSources());
    if (!canSave) {
      const back = element('button', '返回记录', 'tarot-action');
      back.type = 'button';
      back.addEventListener('click', showHistory);
      content.append(back);
      return;
    }
    const save = element('button', '保存本次解读', 'tarot-action primary');
    save.type = 'button';
    save.addEventListener('click', () => {
      try {
        const previous = readHistory().filter(record => record.id !== item.id);
        localStorage.setItem(key, JSON.stringify([item, ...previous].slice(0, 50)));
        save.disabled = true;
        save.textContent = '已保存';
        feedback.textContent = '已写入此浏览器的本机记录。';
      } catch {
        feedback.textContent = '当前浏览器无法保存。解读仍可阅读，可以重试。';
      }
    });
    try {
      if (readHistory().some(record => record.id === item.id)) {
        save.disabled = true;
        save.textContent = '已保存';
      }
    } catch { /* Saving reports storage errors explicitly. */ }
    content.append(save);
  }

  function showHistory() {
    show('我的记录');
    content.append(element('p', '记录保存在当前浏览器中。', 'tarot-note'));
    let entries;
    try { entries = readHistory(); } catch {
      content.append(element('p', '暂时无法读取本机记录。'));
      return;
    }
    if (!entries.length) content.append(element('p', '还没有保存过解读。'));
    for (const entry of entries) {
      const button = element('button', entry.question || (entry.cards.length === 1 ? '单牌指引' : '三牌探索'), 'tarot-record');
      button.type = 'button';
      button.append(element('small', new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(entry.date)));
      button.addEventListener('click', () => renderReading(entry, false));
      content.append(button);
    }
  }

  function flipCard(card, slot) {
    if (!reading || document.body.dataset.tarotStep !== 'flip') return;
    const faceUp = card.classList.toggle('tarot-revealed');
    const position = positions[reading.cards.length][slot];
    const entry = reading.cards[slot];
    const face = deck[entry.card][0] + (entry.reversed ? '，逆位' : '，正位');
    const description = position + '，' + (faceUp ? face : '牌背');
    card.setAttribute('aria-label', description);
    card.setAttribute('aria-pressed', String(faceUp));
    select('#live').textContent = description;
    if (!faceUp || seenSlots.has(slot)) return;
    seenSlots.add(slot);
    if (seenSlots.size === reading.cards.length) {
      viewReading.hidden = false;
      packHint.hidden = true;
    } else {
      packHint.textContent = '已看过 ' + seenSlots.size + ' / ' + reading.cards.length + ' 张';
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    reading = draw(Number(data.get('spread')), String(data.get('question')).trim());
    seenSlots.clear();
    setup.hidden = true;
    document.body.dataset.tarotStep = 'tear';
    backToSetup.hidden = false;
    select('.pack .foot.r').textContent = reading.cards.length + ' 张牌';
    for (const { card } of reading.cards) {
      const image = new Image();
      image.src = illustrations[card];
      image.decode().catch(() => {});
    }
    window.TarotMode.resetPack();
    hit.focus({ preventScroll: true });
  });
  backToSetup.addEventListener('click', () => {
    window.TarotMode.restart();
    window.TarotMode.resetPack();
  });
  historyLink.addEventListener('click', showHistory);
  viewReading.addEventListener('click', () => renderReading(reading, true));
  select('#tarot-close').addEventListener('click', () => dialog.close());

  window.TarotMode = {
    resetPack: null,
    cards() { return reading.cards; },
    packHint() {
      const spread = reading?.cards.length === 3 ? '三牌探索 · 3 张' : '单牌指引 · 1 张';
      return spread + '｜横拖顶封或点击开包';
    },
    cardHTML(entry) {
      const [name, english] = deck[entry.card];
      const orientation = entry.reversed ? 'reversed' : 'upright';
      return '<div class="face tarot-flip" aria-hidden="true"><div class="tarot-side tarot-back">' + foil +
        '</div><div class="tarot-side tarot-front"><div class="tarot-art-frame"><img class="tarot-card-art' +
        (entry.reversed ? ' reversed' : '') + '" src="' + illustrations[entry.card] + '" alt="" draggable="false">' + foil +
        '</div><div class="tarot-card-title"><small lang="en">' + english + '</small><b>' + name +
        '</b><span class="tarot-orientation ' + orientation + '">' + (entry.reversed ? '逆位' : '正位') +
        '</span></div></div></div>';
    },
    prepare(card, slot) {
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', positions[reading.cards.length][slot] + '，牌背');
      card.setAttribute('aria-pressed', 'false');
      card.addEventListener('click', () => flipCard(card, slot));
      card.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) flipCard(card, slot);
      });
    },
    spread(cards) {
      backToSetup.hidden = true;
      for (const card of cards) card.el.tabIndex = 0;
      document.body.dataset.tarotStep = 'flip';
      packHint.textContent = '点击卡片翻面，再点翻回';
      positionLabels.replaceChildren(...positions[reading.cards.length].map(position => element('span', position, 'tarot-position')));
      this.layoutPositions(cards);
      positionLabels.hidden = false;
      if (document.activeElement === document.body) cards.find(card => card.slot === 0)?.el.focus();
    },
    layoutPositions(cards) {
      for (const { el, slot, f } of cards) {
        const label = positionLabels.children[slot];
        if (!label || !f) continue;
        label.style.setProperty('--slot-x', f.x + 'px');
        label.style.setProperty('--slot-bottom', (f.y + el.offsetHeight * f.s / 2) + 'px');
      }
    },
    restart() {
      reading = null;
      packHint.hidden = false;
      positionLabels.hidden = true;
      positionLabels.replaceChildren();
      viewReading.hidden = true;
      backToSetup.hidden = true;
      setup.hidden = false;
      document.body.dataset.tarotStep = 'setup';
      form.querySelector('input:checked').focus();
    }
  };
})();

