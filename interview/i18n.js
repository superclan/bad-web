/* 면담실 페이지 번역(2026-11-06). 게임이 주소에 lang=en|ja 를 넘긴다.
 * - 대사·노드·편지 2는 게임(InterviewScene)이 번역해서 init 메시지로 넘긴다. 여기에는 페이지 자체의 화면 문구만 둔다.
 * - _t('한국어') : 지금 언어 문구. 사전에 없으면 원문
 * - _tw(root)    : 화면에 이미 있는 글자(텍스트·title·aria-label)를 통째로 바꾼다. 페이지 스크립트 맨 앞에서 한 번 부른다
 */
(function () {
  const p = new URLSearchParams(location.search + '&' + location.hash.slice(1));
  const L = p.get('lang') || 'ko';
  const I = L === 'en' ? 0 : L === 'ja' ? 1 : -1;
  const D = {
    // select.html
    '면담실 요원 선택': ['Interview Room — Select Agent', '面談室 要員選択'],
    '← 사무실': ['← Office', '← 事務所'],
    '서하린': ['Seo Harin', 'ソ・ハリン'],
    '류시안': ['Ryu Sian', 'リュ・シアン'],
    '채보미': ['Chae Bomi', 'チェ・ボミ'],
    '한도윤': ['Han Doyun', 'ハン・ドユン'],
    '현장 요원': ['Field Agent', '現場要員'],
    '외부(위탁)': ['External (contract)', '外部（委託）'],
    '선임 요원': ['Senior Agent', '先任要員'],
    '4과 과장 부임을 축하드립니다. 과장님께 맡길 일이 하나 더 있습니다.':
      ['Congratulations on your appointment as Chief of Division 4. There is one more task we would like to entrust to you.',
       '第4課課長へのご着任、おめでとうございます。課長にもう一つお任せしたいことがあります。'],
    '앞으로 요원들을 면담하고 평가해 주세요. 그리고 최종적으로 부적격 요원으로 판단된 1명을 관리국에 고지해 주시면 됩니다.':
      ['Please interview and evaluate the agents from now on. Then simply report to the Bureau the one agent ultimately judged unsuitable.',
       'これから要員たちの面談と評価をお願いします。そして最終的に不適格と判断された要員1名を管理局に告知していただくだけです。'],
    '면담 기록과 평가는 요원들에게 공개되지 않으니, 편하게 대화하세요. 결원이 생길 경우 새로운 요원들이 충당되니 그 점은 걱정하지 마세요!':
      ['Interview records and evaluations are not disclosed to the agents, so feel free to talk openly. Any vacancy will be filled with new agents, so don’t worry about that!',
       '面談記録と評価は要員たちには公開されませんので、気楽に話してください。欠員が出た場合は新しい要員が補充されますので、その点はご心配なく！'],
    '어둠 속을 비추는 등대의 빛처럼,': ['Like a lighthouse beam shining through the dark,', '闇を照らす灯台の光のように、'],
    'Dr 브라이트': ['Dr. Bright', 'Dr. ブライト'],
    '확인': ['OK', '確認'],
    '부적격 요원': ['Unsuitable agent', '不適格要員'],
    '고지': ['Notice', '告知'],
    '출동 기록 없음': ['No deployment record', '出動記録なし'],
    '면담 가능': ['Interview available', '面談可能'],
    '지금은 더 들을 것이 없다 — 다녀오면 열린다': ['Nothing more to hear for now — opens after a deployment', '今は聞くことがない — 出動後に開く'],
    '면담 종료': ['Interviews closed', '面談終了'],
    '폐기': ['Dismissed', '廃棄'],
    ' · 남은 항목 ': [' · Items left: ', '・残り項目 '],
    '출동 기록이 없습니다. 사건에 한 번 데려가면 파일이 열립니다.': ['No deployment record. Take them on a case once to open the file.', '出動記録がありません。一度事件に連れていくとファイルが開きます。'],
    '지금은 더 들을 것이 없습니다. 다음 출동 뒤에 열립니다.': ['Nothing more to hear for now. Opens after the next deployment.', '今は聞くことがありません。次の出動後に開きます。'],
    '면담이 종료된 파일입니다.': ['This file’s interviews are closed.', '面談が終了したファイルです。'],
    '폐기 처리된 파일입니다.': ['This file has been dismissed.', '廃棄処理されたファイルです。'],
    // room.html
    '면담실': ['Interview Room', '面談室'],
    '← 나가기': ['← Leave', '← 退出'],
    '녹화 중단': ['Stop recording', '録画中断'],
    '노트': ['Notes', 'ノート'],
    '닫기': ['Close', '閉じる'],
    '설정 완성도': ['Profile completion', '設定完成度'],
    '인사 파일': ['Personnel file', '人事ファイル'],
    '신원': ['Identity', '身元'],
    '소지품': ['Belongings', '所持品'],
    '임무': ['Missions', '任務'],
    '관계': ['Relations', '関係'],
    '이 면담은 기록되지 않습니다. 오늘 들은 것도 남지 않습니다.': ['This interview will not be recorded. Nothing you heard today will be kept.', 'この面談は記録されません。今日聞いたことも残りません。'],
    '계속 면담': ['Continue', '面談を続ける'],
    '중단': ['Stop', '中断'],
    '오늘 기록 —': ['Today’s record —', '本日の記録 —'],
    '4과 면담 기록 · 과장 보관': ['Div. 4 interview record · Chief’s copy', '第4課面談記録・課長保管'],
    '오늘 들은 것': ['Heard today', '今日聞いたこと'],
    '잠식 징후': ['Signs of erosion', '侵食の兆候'],
    '없음': ['None', 'なし'],
    '미확인': ['Unconfirmed', '未確認'],
    '요청': ['Request', '要望'],
    '특기': ['Key finding', '特記'],
    '과장 전용': ['Chief only', '課長専用'],
    '최종 심사 보고서 · 제출: 사건 종결 후 · 전원 면담 종료 시': ['Final review report · Submit: after case closure · once all interviews are closed', '最終審査報告書・提出：事件終結後・全員の面談終了時'],
    '최종 심사 보고서 · 이 파일은 종료됩니다.': ['Final review report · This file will be closed.', '最終審査報告書・このファイルは終了します。'],
    '최종 심사 보고서 · 제출 조건: 전원 면담 종료 (이 요원 남은 항목 {0})': ['Final review report · Condition: all interviews closed ({0} items left for this agent)', '最終審査報告書・提出条件：全員の面談終了（この要員の残り項目 {0}）'],
    '기록 보관': ['File record', '記録保管'],
    '기록 보관.': ['Record filed.', '記録保管。'],
    '기록 보관 — 파일 종료.': ['Record filed — file closed.', '記録保管 — ファイル終了。'],
    '메모': ['Memo', 'メモ'],
    '더 물을 것: ': ['Follow up: ', '追加で聞くこと：'],
    '과장': ['Chief', '課長'],
    '마무리': ['Wrap up', '締めくくる'],
    '침묵': ['Stay silent', '沈黙'],
    '기록': ['Record', '記録'],
    '다음': ['Next', '次へ'],
    '필요한 것이 있습니까.': ['Is there anything you need?', '何か必要なものはありますか。'],
    '…없다.': ['…No.', '…ない。'],
    '승인': ['Approve', '承認'],
    '보류': ['Hold', '保留'],
    ' — 승인': [' — approved', ' — 承認'],
    ' — 보류': [' — on hold', ' — 保留'],
    '오늘은 여기까지 하겠습니다.': ['That’s all for today.', '今日はここまでにします。'],
    '녹화 시작': ['Start recording', '録画開始'],
    '녹화를 시작합니다.': ['Recording started.', '録画を開始します。'],
  };
  window.LANG = L;
  window._t = function (s, a) {
    let v = I < 0 ? s : (D[s] ? D[s][I] : s);
    if (a !== undefined) v = v.replace('{0}', a);
    return v;
  };
  const TXT = /[가-힣]/;
  window._tw = function (root) {
    if (I < 0) return;
    document.documentElement.lang = L;
    if (D[document.title]) document.title = D[document.title][I];
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const s = n.nodeValue, k = s.trim();
      if (!k || !TXT.test(k) || !D[k]) continue;
      n.nodeValue = s.replace(k, D[k][I]);
    }
    root.querySelectorAll('[title],[aria-label]').forEach((e) => {
      for (const at of ['title', 'aria-label']) { const v = e.getAttribute(at); if (v && D[v]) e.setAttribute(at, D[v][I]); }
    });
  };
})();
