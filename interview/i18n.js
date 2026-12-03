/* 면담실 페이지 번역(2026-11-06). 게임이 주소에 lang=en|ja 를 넘긴다.
 * - 대사·노드·편지 2는 게임(InterviewScene)이 번역해서 init 메시지로 넘긴다. 여기에는 페이지 자체의 화면 문구만 둔다.
 * - _t('한국어') : 지금 언어 문구. 사전에 없으면 원문
 * - _tw(root)    : 화면에 이미 있는 글자(텍스트·title·aria-label)를 통째로 바꾼다. 페이지 스크립트 맨 앞에서 한 번 부른다
 */
(function () {
  const p = new URLSearchParams(location.search + '&' + location.hash.slice(1));
  const L = p.get('lang') || 'ko';
  const LANGS = ['en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'es', 'pt-BR', 'de', 'fr', 'tr', 'pl'];
  const I = LANGS.indexOf(L);
  // 값 = [en, ja, zh-CN, zh-TW, ru, es, pt-BR, de, fr, tr, pl] (2026-11-29 베타 번역 9개 언어 추가, 빠지면 영어)
  const D = {
    "면담실 요원 선택": ["Interview Room — Select Agent", "面談室 要員選択", "面谈室 — 选择要员", "面談室——選擇要員", "Комната бесед — выбор агента", "Sala de entrevistas — Elegir agente", "Sala de entrevistas — Escolher agente", "Gesprächsraum — Agent wählen", "Salle d'entretien — Choisir un agent", "Görüşme Odası — Ajan Seç", "Pokój rozmów — Wybierz agenta"],
    "← 사무실": ["← Office", "← 事務所", "← 办公室", "← 辦公室", "← Офис", "← Oficina", "← Escritório", "← Büro", "← Bureau", "← Ofis", "← Biuro"],
    "서하린": ["Seo Harin", "ソ・ハリン", "徐夏琳", "徐夏琳", "Со Харин", "Seo Harin", "Seo Harin", "Seo Harin", "Seo Harin", "Seo Harin", "Seo Harin"],
    "류시안": ["Ryu Sian", "リュ・シアン", "柳时安", "柳時安", "Рю Сиан", "Ryu Sian", "Ryu Sian", "Ryu Sian", "Ryu Sian", "Ryu Sian", "Ryu Sian"],
    "채보미": ["Chae Bomi", "チェ・ボミ", "蔡宝美", "蔡寶美", "Чхэ Боми", "Chae Bomi", "Chae Bomi", "Chae Bomi", "Chae Bomi", "Chae Bomi", "Chae Bomi"],
    "한도윤": ["Han Doyun", "ハン・ドユン", "韩道允", "韓道允", "Хан Доюн", "Han Doyun", "Han Doyun", "Han Doyun", "Han Doyun", "Han Doyun", "Han Doyun"],
    "현장 요원": ["Field Agent", "現場要員", "现场要员", "現場要員", "Полевой агент", "Agente de campo", "Agente de campo", "Außenagent", "Agent de terrain", "Saha Ajanı", "Agent terenowy"],
    "외부(위탁)": ["External (contract)", "外部（委託）", "外部（委托）", "外部（委託）", "Внешний (по договору)", "Externo (contrato)", "Externo (contrato)", "Extern (Vertrag)", "Externe (contrat)", "Harici (sözleşmeli)", "Zewnętrzny (kontrakt)"],
    "선임 요원": ["Senior Agent", "先任要員", "资深要员", "資深要員", "Старший агент", "Agente veterano", "Agente veterano", "Leitender Agent", "Agent senior", "Kıdemli Ajan", "Starszy agent"],
    "4과 과장 부임을 축하드립니다. 과장님께 맡길 일이 하나 더 있습니다.": ["Congratulations on your appointment as Chief of Division 4. There is one more task we would like to entrust to you.", "第4課課長へのご着任、おめでとうございます。課長にもう一つお任せしたいことがあります。", "恭喜您就任第4课课长。还有一件事想托付给课长。", "恭喜您就任第4課課長。另外還有一件事要交給您。", "Поздравляем с назначением на пост начальника 4-го отдела. Мы хотели бы поручить вам ещё одно дело.", "Felicidades por su nombramiento como Jefe de la División 4. Hay una tarea más que quisiéramos confiarle.", "Parabéns pela nomeação como Chefe da Divisão 4. Há mais uma tarefa que gostaríamos de lhe confiar.", "Herzlichen Glückwunsch zu Ihrer Ernennung zum Leiter der Abteilung 4. Wir möchten Ihnen noch eine weitere Aufgabe anvertrauen.", "Félicitations pour votre nomination au poste de Chef de la Division 4. Il y a encore une tâche que nous aimerions vous confier.", "4. Şube Şefi olarak atanmanızı tebrik ederiz. Size emanet etmek istediğimiz bir görev daha var.", "Gratulujemy objęcia stanowiska Kierowniczki Wydziału 4. Chcielibyśmy powierzyć Pani jeszcze jedno zadanie."],
    "앞으로 요원들을 면담하고 평가해 주세요. 그리고 최종적으로 부적격 요원으로 판단된 1명을 관리국에 고지해 주시면 됩니다.": ["Please interview and evaluate the agents from now on. Then simply report to the Bureau the one agent ultimately judged unsuitable.", "これから要員たちの面談と評価をお願いします。そして最終的に不適格と判断された要員1名を管理局に告知していただくだけです。", "今后请与要员们面谈并进行评估。最后，只需将判定为不合格的1名要员通报管理局即可。", "今後請與要員們面談並進行評估。最後，只要將判定為不適任的1名要員通報管理局即可。", "Впредь проводите беседы с агентами и оценивайте их. А в итоге просто сообщите Бюро об одном агенте, признанном непригодным.", "A partir de ahora, entreviste y evalúe a los agentes. Después, simplemente notifique a la Oficina el nombre del agente que finalmente considere no apto.", "De agora em diante, entreviste e avalie os agentes. Depois, basta informar à Agência o único agente considerado, ao final, inapto.", "Führen Sie künftig Gespräche mit den Agenten und beurteilen Sie sie. Melden Sie dem Amt dann einfach den einen Agenten, den Sie letztlich als ungeeignet einstufen.", "Désormais, veuillez mener des entretiens avec les agents et les évaluer. Il vous suffira ensuite de signaler au Bureau l'agent jugé finalement inapte.", "Bundan sonra lütfen ajanlarla görüşüp onları değerlendirin. Sonunda uygunsuz bulduğunuz tek bir ajanı Büro'ya bildirmeniz yeterli.", "Prosimy odtąd prowadzić rozmowy z agentami i ich oceniać. Na koniec wystarczy zgłosić Biuru jednego agenta uznanego ostatecznie za nieprzydatnego."],
    "면담 기록과 평가는 요원들에게 공개되지 않으니, 편하게 대화하세요. 결원이 생길 경우 새로운 요원들이 충당되니 그 점은 걱정하지 마세요!": ["Interview records and evaluations are not disclosed to the agents, so feel free to talk openly. Any vacancy will be filled with new agents, so don’t worry about that!", "面談記録と評価は要員たちには公開されませんので、気楽に話してください。欠員が出た場合は新しい要員が補充されますので、その点はご心配なく！", "面谈记录和评估不会向要员们公开，请放心交谈。如有缺员，会补充新的要员，这一点请不必担心！", "面談紀錄與評估不會向要員公開，請放心交談。出現缺額時會補上新的要員，這點請不必擔心！", "Записи бесед и оценки агентам не раскрываются, так что говорите свободно. Если появится вакансия, её заполнят новые агенты, так что об этом не беспокойтесь!", "Los registros de las entrevistas y las evaluaciones no se revelan a los agentes, así que hable con total libertad. Cualquier vacante se cubrirá con nuevos agentes, así que no se preocupe por eso.", "Os registros das entrevistas e as avaliações não são revelados aos agentes, então fique à vontade para conversar. Qualquer vaga será preenchida por novos agentes, então não se preocupe com isso!", "Gesprächsprotokolle und Beurteilungen werden den Agenten nicht offengelegt, sprechen Sie also ganz offen. Frei werdende Stellen werden mit neuen Agenten besetzt, darum müssen Sie sich keine Sorgen machen!", "Les comptes rendus d'entretien et les évaluations ne sont pas communiqués aux agents : parlez librement. Tout poste vacant sera pourvu par de nouveaux agents, ne vous en inquiétez pas !", "Görüşme kayıtları ve değerlendirmeler ajanlara açıklanmaz, o yüzden rahatça konuşun. Boşalan yerler yeni ajanlarla doldurulacak, bunu dert etmeyin!", "Zapisy rozmów i oceny nie są ujawniane agentom, więc proszę rozmawiać swobodnie. Wakaty zostaną uzupełnione nowymi agentami, więc nie ma się czym martwić!"],
    "어둠 속을 비추는 등대의 빛처럼,": ["Like a lighthouse beam shining through the dark,", "闇を照らす灯台の光のように、", "如同照亮黑暗的灯塔之光，", "如同照亮黑暗的燈塔之光，", "Как свет маяка, пронзающий тьму,", "Como la luz de un faro que atraviesa la oscuridad,", "Como a luz de um farol cortando a escuridão,", "Wie das Licht eines Leuchtturms, das die Dunkelheit durchdringt,", "Tel le faisceau d'un phare perçant les ténèbres,", "Karanlığı yaran bir deniz feneri ışığı gibi,", "Jak światło latarni rozświetlające mrok,"],
    "Dr 브라이트": ["Dr. Bright", "Dr. ブライト", "Dr.布莱特", "Dr. 布萊特", "Д-р Брайт", "Dr. Bright", "Dr. Bright", "Dr. Bright", "Dr Bright", "Dr. Bright", "Dr Bright"],
    "확인": ["OK", "確認", "确认", "確認", "ОК", "OK", "OK", "OK", "OK", "Tamam", "OK"],
    "부적격 요원": ["Unsuitable agent", "不適格要員", "不合格要员", "不適任要員", "Непригодный агент", "Agente no apto", "Agente inapto", "Ungeeigneter Agent", "Agent inapte", "Uygunsuz ajan", "Agent nieprzydatny"],
    "고지": ["Notice", "告知", "通报", "通報", "Сообщить", "Notificar", "Informar", "Meldung", "Signaler", "Bildir", "Zgłoś"],
    "출동 기록 없음": ["No deployment record", "出動記録なし", "无出动记录", "無出動紀錄", "Нет записей выездов", "Sin registro de despliegue", "Sem registro de missão", "Kein Einsatzprotokoll", "Aucune intervention", "Görev kaydı yok", "Brak zapisów wyjazdów"],
    "면담 가능": ["Interview available", "面談可能", "可面谈", "可面談", "Беседа доступна", "Entrevista disponible", "Entrevista disponível", "Gespräch möglich", "Entretien disponible", "Görüşme yapılabilir", "Rozmowa dostępna"],
    "지금은 더 들을 것이 없다 — 다녀오면 열린다": ["Nothing more to hear for now — opens after a deployment", "今は聞くことがない — 出動後に開く", "现在没有更多可问的了 —— 出动后开放", "目前沒有更多可聽的——出動後開放", "Пока больше нечего услышать — откроется после выезда", "Nada más que escuchar por ahora — se abre tras un despliegue", "Nada mais a ouvir por ora — abre após uma mobilização", "Vorerst nichts mehr zu hören — öffnet sich nach einem Einsatz", "Plus rien à entendre pour l'instant — disponible après une intervention", "Şimdilik dinlenecek bir şey yok — bir görevden sonra açılır", "Na razie nie ma nic więcej do usłyszenia — odblokuje się po wyjeździe"],
    "면담 종료": ["Interviews closed", "面談終了", "面谈结束", "面談結束", "Беседы окончены", "Entrevistas cerradas", "Entrevistas encerradas", "Gespräche beendet", "Entretiens terminés", "Görüşmeler kapandı", "Rozmowy zakończone"],
    "폐기": ["Dismissed", "廃棄", "已除名", "銷毀", "Списан", "Descartado", "Descartado", "Entlassen", "Écarté", "İmha edildi", "Skasowany"],
    " · 남은 항목 ": [" · Items left: ", "・残り項目 ", " · 剩余项目 ", " · 剩餘項目 ", " · Осталось пунктов: ", " · Puntos restantes: ", " · Itens restantes: ", " · Verbleibend: ", " · Restants : ", " · Kalan madde: ", " · Pozostało: "],
    "출동 기록이 없습니다.": ["No deployment record.", "出動記録がありません。", "没有出动记录。", "沒有出動紀錄。", "Нет записей о выездах.", "Sin registro de despliegue.", "Sem registro de missão.", "Kein Einsatzprotokoll.", "Aucune intervention notée.", "Görev kaydı yok.", "Brak zapisów wyjazdów."],
    "지금은 더 들을 것이 없습니다. 다음 출동 뒤에 열립니다.": ["Nothing more to hear for now. Opens after the next deployment.", "今は聞くことがありません。次の出動後に開きます。", "现在没有更多可问的了。下次出动后开放。", "目前沒有更多可聽的。下次出動後開放。", "Пока больше нечего услышать. Откроется после следующего выезда.", "Nada más que escuchar por ahora. Se abre tras el siguiente despliegue.", "Nada mais a ouvir por ora. Abre após a próxima mobilização.", "Vorerst gibt es nichts mehr zu hören. Öffnet sich nach dem nächsten Einsatz.", "Plus rien à entendre pour l'instant. Disponible après la prochaine intervention.", "Şimdilik dinlenecek bir şey yok. Bir sonraki görevden sonra açılır.", "Na razie nie ma nic więcej do usłyszenia. Odblokuje się po następnym wyjeździe."],
    "면담이 종료된 파일입니다.": ["This file’s interviews are closed.", "面談が終了したファイルです。", "此档案的面谈已结束。", "此檔案的面談已結束。", "Беседы по этому досье окончены.", "Las entrevistas de este expediente están cerradas.", "As entrevistas desta ficha estão encerradas.", "Die Gespräche zu dieser Akte sind beendet.", "Les entretiens de ce dossier sont terminés.", "Bu dosyanın görüşmeleri kapandı.", "Rozmowy w tych aktach są zakończone."],
    "폐기 처리된 파일입니다.": ["This file has been dismissed.", "廃棄処理されたファイルです。", "此档案已被除名。", "此檔案已銷毀。", "Это досье списано.", "Este expediente fue descartado.", "Esta ficha foi descartada.", "Diese Akte wurde verworfen.", "Ce dossier a été écarté.", "Bu dosya imha edildi.", "Te akta zostały skasowane."],
    "면담실": ["Interview Room", "面談室", "面谈室", "面談室", "Комната бесед", "Sala de entrevistas", "Sala de entrevistas", "Gesprächsraum", "Salle d'entretien", "Görüşme Odası", "Pokój rozmów"],
    "← 나가기": ["← Leave", "← 退出", "← 离开", "← 離開", "← Выйти", "← Salir", "← Sair", "← Verlassen", "← Quitter", "← Çık", "← Wyjdź"],
    "녹화 중단": ["Stop recording", "録画中断", "停止录像", "停止錄影", "Остановить запись", "Detener grabación", "Parar gravação", "Aufnahme stoppen", "Arrêter l'enreg.", "Kaydı durdur", "Zatrzymaj nagrywanie"],
    "노트": ["Notes", "ノート", "笔记", "筆記", "Заметки", "Notas", "Notas", "Notizen", "Notes", "Notlar", "Notatki"],
    "닫기": ["Close", "閉じる", "关闭", "關閉", "Закрыть", "Cerrar", "Fechar", "Schließen", "Fermer", "Kapat", "Zamknij"],
    "설정 완성도": ["Profile completion", "設定完成度", "档案完成度", "設定完成度", "Заполненность досье", "Perfil completado", "Perfil completo", "Profil-Fortschritt", "Profil complété", "Profil tamamlanması", "Kompletność profilu"],
    "인사 파일": ["Personnel file", "人事ファイル", "人事档案", "人事檔案", "Личное дело", "Expediente personal", "Ficha pessoal", "Personalakte", "Dossier personnel", "Personel dosyası", "Akta osobowe"],
    "신원": ["Identity", "身元", "身份", "身分", "Личность", "Identidad", "Identidade", "Identität", "Identité", "Kimlik", "Tożsamość"],
    "소지품": ["Belongings", "所持品", "随身物品", "隨身物品", "Личные вещи", "Pertenencias", "Pertences", "Besitz", "Effets perso", "Eşyalar", "Przedmioty"],
    "임무": ["Missions", "任務", "任务", "任務", "Задания", "Misiones", "Missões", "Aufträge", "Missions", "Görevler", "Misje"],
    "관계": ["Relations", "関係", "关系", "關係", "Связи", "Relaciones", "Relações", "Beziehungen", "Relations", "İlişkiler", "Relacje"],
    "이 면담은 기록되지 않습니다. 오늘 들은 것도 남지 않습니다.": ["This interview will not be recorded. Nothing you heard today will be kept.", "この面談は記録されません。今日聞いたことも残りません。", "本次面谈不会被记录。今天听到的内容也不会保留。", "這次面談不會被記錄。今天聽到的內容也不會留下。", "Эта беседа не будет записана. Ничего из услышанного сегодня не сохранится.", "Esta entrevista no quedará registrada. Nada de lo que escuchó hoy se conservará.", "Esta entrevista não será registrada. Nada do que você ouviu hoje será guardado.", "Dieses Gespräch wird nicht protokolliert. Nichts, was Sie heute gehört haben, bleibt erhalten.", "Cet entretien ne sera pas enregistré. Rien de ce que vous avez entendu aujourd'hui ne sera conservé.", "Bu görüşme kaydedilmeyecek. Bugün duyduklarınızın hiçbiri saklanmayacak.", "Ta rozmowa nie zostanie zapisana. Nic z tego, co dziś usłyszano, nie zostanie zachowane."],
    "계속 면담": ["Continue", "面談を続ける", "继续", "繼續", "Продолжить", "Continuar", "Continuar", "Fortfahren", "Continuer", "Devam et", "Kontynuuj"],
    "중단": ["Stop", "中断", "中止", "中止", "Стоп", "Detener", "Parar", "Stopp", "Arrêter", "Durdur", "Przerwij"],
    "오늘 기록 —": ["Today’s record —", "本日の記録 —", "今日记录 ——", "今日紀錄——", "Запись за сегодня —", "Registro de hoy —", "Registro de hoje —", "Heutiges Protokoll —", "Compte rendu du jour —", "Bugünün kaydı —", "Dzisiejszy zapis —"],
    "4과 면담 기록 · 과장 보관": ["Div. 4 interview record · Chief’s copy", "第4課面談記録・課長保管", "第4课面谈记录 · 课长保管", "第4課面談紀錄・課長保管", "Записи бесед 4-го отдела · экземпляр начальника", "Registro de entrevistas de la División 4 · Copia del jefe", "Registro de entrevistas da Div. 4 · Cópia do Chefe", "Gesprächsprotokoll Abt. 4 · Exemplar des Leiters", "Comptes rendus d'entretien Div. 4 · Copie du Chef", "4. Şube görüşme kaydı · Şefin nüshası", "Zapis rozmów Wydziału 4 · Egzemplarz kierowniczki"],
    "오늘 들은 것": ["Heard today", "今日聞いたこと", "今日所闻", "今日所聞", "Услышано сегодня", "Lo oído hoy", "Ouvido hoje", "Heute gehört", "Entendu ce jour", "Bugün duyulanlar", "Usłyszane dziś"],
    "잠식 징후": ["Signs of erosion", "侵食の兆候", "侵蚀迹象", "侵蝕徵兆", "Признаки поглощения", "Señales de erosión", "Sinais de corrosão", "Zersetzungszeichen", "Signes d'emprise", "Aşınma belirtileri", "Oznaki erozji"],
    "없음": ["None", "なし", "无", "無", "Нет", "Ninguno", "Nenhum", "Keine", "Aucun", "Yok", "Brak"],
    "미확인": ["Unconfirmed", "未確認", "未确认", "未確認", "Не подтверждено", "Sin confirmar", "Não confirmado", "Unbestätigt", "Non confirmé", "Doğrulanmadı", "Niepotwierdzone"],
    "요청": ["Request", "要望", "请求", "請求", "Просьба", "Solicitud", "Pedido", "Bitte", "Demande", "Talep", "Prośba"],
    "특기": ["Key finding", "特記", "特记", "特記", "Важное", "Dato clave", "Destaque", "Befund", "Point notable", "Önemli bulgu", "Kluczowa uwaga"],
    "과장 전용": ["Chief only", "課長専用", "课长专用", "課長專用", "Для начальника", "Solo el jefe", "Só o Chefe", "Nur Leiter", "Chef uniquement", "Yalnızca Şef", "Tylko kierownik"],
    "최종 심사 보고서 · 제출: 사건 종결 후 · 전원 면담 종료 시": ["Final review report · Submit: after case closure · once all interviews are closed", "最終審査報告書・提出：事件終結後・全員の面談終了時", "最终审查报告 · 提交：事件结案后 · 全员面谈结束时", "最終審查報告・提交：事件結案後・全員面談結束時", "Итоговый отчёт об оценке · Сдать: после закрытия дела · когда все беседы окончены", "Informe de evaluación final · Entrega: tras cerrar el caso · cuando todas las entrevistas estén cerradas", "Relatório de avaliação final · Entrega: após o encerramento do caso · quando todas as entrevistas estiverem encerradas", "Abschlussbeurteilung · Einreichung: nach Fallabschluss · sobald alle Gespräche beendet sind", "Rapport d'évaluation final · Remise : après clôture de l'affaire · une fois tous les entretiens terminés", "Nihai değerlendirme raporu · Teslim: vaka kapandıktan sonra · tüm görüşmeler kapanınca", "Końcowy raport oceny · Złożenie: po zamknięciu sprawy · gdy wszystkie rozmowy zostaną zakończone"],
    "최종 심사 보고서 · 이 파일은 종료됩니다.": ["Final review report · This file will be closed.", "最終審査報告書・このファイルは終了します。", "最终审查报告 · 此档案将被关闭。", "最終審查報告・此檔案將結束。", "Итоговый отчёт об оценке · Это досье будет закрыто.", "Informe de evaluación final · Este expediente se cerrará.", "Relatório de avaliação final · Esta ficha será encerrada.", "Abschlussbeurteilung · Diese Akte wird geschlossen.", "Rapport d'évaluation final · Ce dossier sera clos.", "Nihai değerlendirme raporu · Bu dosya kapatılacak.", "Końcowy raport oceny · Te akta zostaną zamknięte."],
    "최종 심사 보고서 · 제출 조건: 전원 면담 종료 (이 요원 남은 항목 {0})": ["Final review report · Condition: all interviews closed ({0} items left for this agent)", "最終審査報告書・提出条件：全員の面談終了（この要員の残り項目 {0}）", "最终审查报告 · 提交条件：全员面谈结束（该要员剩余项目 {0}）", "最終審查報告・提交條件：全員面談結束（此要員剩餘項目{0}）", "Итоговый отчёт об оценке · Условие: все беседы окончены (у этого агента осталось пунктов: {0})", "Informe de evaluación final · Condición: todas las entrevistas cerradas (puntos restantes de este agente: {0})", "Relatório de avaliação final · Condição: todas as entrevistas encerradas ({0} itens restantes deste agente)", "Abschlussbeurteilung · Bedingung: alle Gespräche beendet ({0} Punkte bei diesem Agenten offen)", "Rapport d'évaluation final · Condition : tous les entretiens terminés ({0} éléments restants pour cet agent)", "Nihai değerlendirme raporu · Şart: tüm görüşmeler kapalı (bu ajan için kalan madde: {0})", "Końcowy raport oceny · Warunek: wszystkie rozmowy zakończone (pozostało punktów dla tego agenta: {0})"],
    "기록 보관": ["File record", "記録保管", "存档", "歸檔", "В архив", "Archivar", "Arquivar", "Ablegen", "Archiver", "Kaydı arşivle", "Archiwizuj"],
    "기록 보관.": ["Record filed.", "記録保管。", "已存档。", "已歸檔。", "Сдано в архив.", "Registro archivado.", "Arquivado.", "Abgelegt.", "Archivé.", "Kayıt arşivlendi.", "Zarchiwizowano."],
    "기록 보관 — 파일 종료.": ["Record filed — file closed.", "記録保管 — ファイル終了。", "已存档 —— 档案关闭。", "已歸檔——檔案結束。", "Сдано в архив — досье закрыто.", "Archivado — expediente cerrado.", "Arquivado — ficha encerrada.", "Abgelegt — Akte geschlossen.", "Archivé — dossier clos.", "Kayıt arşivlendi — dosya kapandı.", "Zarchiwizowano — akta zamknięte."],
    "메모": ["Memo", "メモ", "备忘", "備註", "Заметка", "Nota", "Memo", "Memo", "Mémo", "Not", "Notatka"],
    "더 물을 것: ": ["Follow up: ", "追加で聞くこと：", "追问：", "待追問：", "Уточнить: ", "Preguntar más: ", "Perguntar mais: ", "Nachfragen: ", "À creuser : ", "Sorulacaklar: ", "Do dopytania: "],
    "과장": ["Chief", "課長", "课长", "課長", "Начальник", "Jefe", "Chefe", "Leiter", "Chef", "Şef", "Kierownik"],
    "마무리": ["Wrap up", "締めくくる", "收尾", "收尾", "Завершить", "Concluir", "Encerrar", "Abschließen", "Conclure", "Bitir", "Zakończ"],
    "침묵": ["Stay silent", "沈黙", "沉默", "沉默", "Промолчать", "Guardar silencio", "Ficar calado", "Schweigen", "Se taire", "Sessiz kal", "Milczeć"],
    "기록": ["Record", "記録", "记录", "記錄", "Записать", "Registrar", "Registro", "Notieren", "Noter", "Kaydet", "Zapisz"],
    "다음": ["Next", "次へ", "下一步", "下一步", "Далее", "Seguir", "Próximo", "Weiter", "Suivant", "İleri", "Dalej"],
    "필요한 것이 있습니까.": ["Is there anything you need?", "何か必要なものはありますか。", "有什么需要的吗？", "有什麼需要的嗎？", "Вам что-нибудь нужно?", "¿Necesita algo?", "Precisa de alguma coisa?", "Brauchen Sie etwas?", "Avez-vous besoin de quelque chose ?", "İhtiyacınız olan bir şey var mı?", "Czy czegoś potrzeba?"],
    "…없다.": ["…No.", "…ない。", "……没有", "…沒有。", "…Нет.", "…No.", "…Não.", "… Nein.", "…Non.", "…Yok.", "…Nie."],
    "승인": ["Approve", "承認", "批准", "批准", "Одобрить", "Aprobar", "Aprovar", "Genehmigen", "Approuver", "Onayla", "Zatwierdź"],
    "보류": ["Hold", "保留", "保留", "保留", "Отложить", "Aplazar", "Adiar", "Vertagen", "Différer", "Beklet", "Wstrzym."],
    " — 승인": [" — approved", " — 承認", " —— 已批准", " — 批准", " — одобрено", " — aprobado", " — aprovado", " — genehmigt", " — approuvé", " — onaylandı", " — zatwierdzono"],
    " — 보류": [" — on hold", " — 保留", " —— 保留", " — 保留", " — отложено", " — aplazado", " — adiado", " — vertagt", " — différé", " — bekletiliyor", " — wstrzymano"],
    "오늘은 여기까지 하겠습니다.": ["That’s all for today.", "今日はここまでにします。", "今天就到这里。", "今天就到這裡。", "На сегодня всё.", "Eso es todo por hoy.", "Por hoje é só.", "Das ist alles für heute.", "Ce sera tout pour aujourd'hui.", "Bugünlük bu kadar.", "Na dziś to wszystko."],
    "녹화 시작": ["Start recording", "録画開始", "开始录像", "開始錄影", "Начать запись", "Iniciar grabación", "Iniciar gravação", "Aufnahme starten", "Lancer l'enreg.", "Kaydı başlat", "Rozpocznij nagrywanie"],
    "녹화를 시작합니다.": ["Recording started.", "録画を開始します。", "开始录像。", "開始錄影。", "Запись начата.", "Grabación iniciada.", "Gravação iniciada.", "Aufnahme gestartet.", "Enregistrement lancé.", "Kayıt başladı.", "Rozpoczynam nagrywanie."],
  };
  window.LANG = L;
  // 글꼴(2026-11-29): 중국어면 중국어 한자 글꼴을 먼저, 라틴 확장·키릴은 IBM Plex Sans로
  try {
    const zh = L === 'zh-CN' ? '"Noto Sans SC",' : L === 'zh-TW' ? '"Noto Sans TC",' : '';
    const r = document.documentElement.style;
    r.setProperty('--sans', `"IBM Plex Sans KR","IBM Plex Sans",${zh}"Zen Kaku Gothic New",system-ui,"Apple SD Gothic Neo",sans-serif`);
    r.setProperty('--mono', `ui-monospace,"SF Mono",Menlo,Consolas,"IBM Plex Sans KR","IBM Plex Sans",${zh}monospace`);
  } catch (e) { /* 무시 */ }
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
