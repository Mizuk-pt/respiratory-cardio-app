// 呼吸器・循環器 国試問題バンク
// category: "respiratory" | "cardiovascular"
// subcategory: 分野名
// difficulty: 1=易 2=標準 3=難
// answers: 正解番号の配列（1始まり）

const QUESTION_BANK = [

  // ===========================
  // 呼吸器系
  // ===========================

  // ---- スパイロメトリー・呼吸機能検査 ----
  {
    id: "R001",
    round: 53, session: "午前", number: 86,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "スパイロメトリーで計測できないのはどれか。",
    choices: [
      "最大換気量（MV）",
      "努力性肺活量（FVC）",
      "1秒量（FEV₁）",
      "機能的残気量（FRC）",
      "肺活量（VC）"
    ],
    answers: [4],
    difficulty: 2,
    explanation: "スパイロメトリーは開放回路法のため、肺の中に常に残っている量（残気量RV、機能的残気量FRC、全肺気量TLC）は計測できない。FRCはガス希釈法や体プレスチスモグラフィーで測定する。",
    tags: ["スパイロメトリー", "呼吸機能検査", "FRC"]
  },
  {
    id: "R002",
    round: 47, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "閉塞性換気障害の所見として正しいのはどれか。2つ選べ。",
    choices: [
      "%VC < 80%",
      "FEV₁/FVC% < 70%",
      "FEV₁/FVC% ≥ 70%",
      "肺過膨張",
      "%VC ≥ 80%"
    ],
    answers: [2, 4],
    difficulty: 2,
    explanation: "閉塞性換気障害（COPDなど）の特徴はFEV₁/FVC% < 70%と肺過膨張（残気量増加、TLC増加）。%VCは正常か軽度低下。拘束性は%VC < 80%かつFEV₁/FVC% ≥ 70%。",
    tags: ["COPD", "閉塞性", "拘束性", "スパイロメトリー"]
  },
  {
    id: "R003",
    round: 53, session: "午前", number: 35,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "慢性閉塞性肺疾患（COPD）の身体所見として正しいのはどれか。2つ選べ。",
    choices: [
      "樽状胸",
      "横隔膜の挙上",
      "口すぼめ呼吸",
      "呼吸数の低下",
      "吸気時の補助筋使用"
    ],
    answers: [1, 3],
    difficulty: 1,
    explanation: "COPDでは肺過膨張による樽状胸（barrel chest）と、呼気時の気道虚脱を防ぐための口すぼめ呼吸がみられる。横隔膜は下降（平低化）し、補助筋は主に呼気時に使用される。",
    tags: ["COPD", "身体所見", "樽状胸", "口すぼめ呼吸"]
  },
  {
    id: "R004",
    round: 53, session: "午後", number: 95,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "慢性閉塞性肺疾患（COPD）患者の胸部エックス線写真で特徴的なのはどれか。",
    choices: [
      "縦隔の拡大",
      "横隔膜の挙上",
      "肺野の透過性亢進",
      "肺門部の縮小",
      "心陰影の拡大"
    ],
    answers: [3],
    difficulty: 1,
    explanation: "COPDでは肺の過膨張により肺野の透過性が亢進する。また横隔膜は平低化（下降）し、心陰影は縦長になる（滴状心）。縦隔は拡大しない。",
    tags: ["COPD", "胸部X線", "画像所見"]
  },
  {
    id: "R005",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "フローボリューム曲線でCOPDに特徴的な所見はどれか。",
    choices: [
      "ピークフローの著明な低下と全体的な縮小",
      "呼気部分が上に凸（コンケーブ型）",
      "呼気部分が下に凸（コンベックス型）",
      "吸気部分の平坦化",
      "全体が相似形で小さい"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "COPDのフローボリューム曲線は呼気部分が下に凸（コンケーブ型/scooped out型）となる。これは末梢気道の閉塞・虚脱による。拘束性障害では全体が相似形で縮小する。吸気部分の平坦化は上気道閉塞を示す。",
    tags: ["フローボリューム曲線", "COPD", "閉塞性"]
  },

  // ---- COPD ----
  {
    id: "R006",
    round: 47, session: "午前", number: 18,
    category: "respiratory",
    subcategory: "COPD・呼吸リハビリ",
    question: "55歳の女性。COPDに対して在宅酸素療法（HOT）を行っている。MRCグレード3（Hugh-Jones分類IV相当）である。この患者に指導する運動として適切なのはどれか。",
    choices: [
      "階段昇降",
      "速歩",
      "ジョギング",
      "ゴルフ",
      "四肢体幹のストレッチ"
    ],
    answers: [5],
    difficulty: 2,
    explanation: "MRC grade 3（平地で100m歩くと息切れで休む）かつHOT使用中は重症COPD。高強度運動（階段・速歩・ジョギング）は禁忌に近い。ゴルフはラウンドすれば歩行距離が長く酸素消費が大きい。ストレッチは低負荷で安全に実施できる。",
    tags: ["COPD", "HOT", "MRC", "運動療法", "禁忌"]
  },
  {
    id: "R007",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "COPD・呼吸リハビリ",
    question: "Hugh-Jones分類のIV度に相当する状態として正しいのはどれか。",
    choices: [
      "同年齢の健常者と同様に歩けるが丘や階段は無理",
      "平地でも健常者に遅れるが自分のペースで1.6km以上歩ける",
      "平地でも100m前後で息切れのため休息が必要",
      "安静にしていても息切れがある",
      "着替えでも息切れがあり外出困難"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "Hugh-Jones分類: I度=同年代と同等、II度=平地はOKだが坂・階段で遅れる、III度=平地で休みながら歩く（100m以内）、IV度=少し動くと息切れ（数分以内）、V度=安静時も息切れ・着替えも困難。IV度は「少し動くと」が重要ポイント。",
    tags: ["Hugh-Jones分類", "COPD", "重症度"]
  },
  {
    id: "R008",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "COPD・呼吸リハビリ",
    question: "COPDの呼吸リハビリテーションで正しいのはどれか。2つ選べ。",
    choices: [
      "口すぼめ呼吸は呼気時の気道閉塞を防ぐ",
      "腹式呼吸は横隔膜を使わない呼吸法である",
      "持続的有酸素運動は運動耐容能を改善する",
      "呼吸介助は吸気相に胸郭を圧迫して行う",
      "インセンティブスパイロメトリーは呼気を促す"
    ],
    answers: [1, 3],
    difficulty: 2,
    explanation: "口すぼめ呼吸は陽圧をかけて呼気時の末梢気道虚脱・閉塞を防ぐ。持続的有酸素運動（エルゴメーター、歩行など）は運動耐容能（最大酸素摂取量）を改善する。腹式呼吸は横隔膜を積極的に使う。呼吸介助は呼気相に胸郭を圧迫。インセンティブスパイロメトリーは吸気を促す器具。",
    tags: ["呼吸リハビリ", "口すぼめ呼吸", "腹式呼吸", "運動療法"]
  },
  {
    id: "R009",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "COPD・呼吸リハビリ",
    question: "COPDの安定期に推奨される運動療法として誤っているのはどれか。",
    choices: [
      "個人の運動耐容能に応じた強度で行う",
      "有酸素運動と筋力強化を組み合わせる",
      "息切れが出たら即座に中止する",
      "6分間歩行試験で運動耐容能を評価する",
      "Borgスケールで自覚的運動強度を確認する"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "COPDでは運動中の息切れは必発であり、息切れが出ても即中止する必要はない。Borgスケール3〜4（ちょうどきつい）程度を目標に継続する。中止基準はSpO2の著明な低下（< 85〜88%）、胸痛、めまいなど。",
    tags: ["COPD", "運動療法", "運動中止基準", "Borgスケール"]
  },

  // ---- 気管支喘息 ----
  {
    id: "R010",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "気管支喘息",
    question: "気管支喘息の発作時にみられる所見として正しいのはどれか。2つ選べ。",
    choices: [
      "呼気延長",
      "吸気時の喘鳴",
      "呼気時の喘鳴（wheezing）",
      "吸気困難が主体",
      "気道の不可逆性狭窄"
    ],
    answers: [1, 3],
    difficulty: 1,
    explanation: "気管支喘息では気道の可逆性狭窄が特徴。発作時は呼気延長と呼気時の喘鳴（wheeze）がみられる。吸気は比較的スムーズだが、呼気時に気道が狭まるため努力性呼気が必要。気道狭窄は可逆性（治療で改善する）がCOPDとの違い。",
    tags: ["気管支喘息", "発作", "喘鳴", "呼気延長"]
  },
  {
    id: "R011",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "気管支喘息",
    question: "気管支喘息とCOPDの鑑別点で正しいのはどれか。",
    choices: [
      "喘息は気道閉塞が不可逆的である",
      "COPDは主に非喫煙者に発症する",
      "喘息は気管支拡張薬により閉塞が著明に改善する",
      "COPDは発作性に症状が悪化する",
      "どちらもFEV₁/FVC% < 70%となる"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "喘息の最大の特徴は気道閉塞の可逆性（β2刺激薬吸入後にFEV₁が著明改善）。COPDは不可逆的閉塞で主に喫煙者に発症、慢性進行性。喘息は発作性症状を呈するが、COPDは慢性的に労作時症状が続く。",
    tags: ["気管支喘息", "COPD", "鑑別", "可逆性"]
  },

  // ---- 肺炎・間質性肺炎 ----
  {
    id: "R012",
    round: 53, session: "午後", number: 76,
    category: "respiratory",
    subcategory: "肺炎・間質性肺炎",
    question: "訓練開始時に熱感があり、体温は38.5℃であった。胸部を聴診したところ右下肺野に水泡音が聞かれた。この患者に最も考えられる疾患はどれか。",
    choices: [
      "気胸",
      "右下葉肺炎",
      "胸水貯留",
      "気管支喘息発作",
      "肺塞栓症"
    ],
    answers: [2],
    difficulty: 1,
    explanation: "発熱＋右下肺野の水泡音（湿性ラ音）は肺炎の典型的所見。水泡音は気道内の分泌物を空気が通過する音。気胸や胸水では呼吸音減弱・消失。喘息発作では乾性ラ音（wheezing）。肺塞栓では胸痛・突然の呼吸困難が特徴。",
    tags: ["肺炎", "水泡音", "聴診所見", "発熱"]
  },
  {
    id: "R013",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "肺炎・間質性肺炎",
    question: "間質性肺炎の特徴として正しいのはどれか。2つ選べ。",
    choices: [
      "閉塞性換気障害",
      "拘束性換気障害",
      "吸気時の捻髪音（fine crackle）",
      "呼気時の喘鳴",
      "フローボリューム曲線のコンケーブ型"
    ],
    answers: [2, 3],
    difficulty: 2,
    explanation: "間質性肺炎は肺の間質（肺胞壁・結合組織）が線維化して肺が硬くなる疾患。特徴は拘束性換気障害（%VC低下）と吸気終末の捻髪音（fine crackle/Velcro音）。フローボリューム曲線は全体が相似形で小さい。",
    tags: ["間質性肺炎", "拘束性換気障害", "捻髪音", "fine crackle"]
  },
  {
    id: "R014",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "肺炎・間質性肺炎",
    question: "右中葉肺炎に対する排痰体位で適切なのはどれか。",
    choices: [
      "仰臥位（背臥位）",
      "右側を上にした側臥位",
      "左側を上にした側臥位",
      "腹臥位",
      "トレンデレンブルグ体位"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "排痰体位では患側肺を上にする（重力で痰を主気管支側に移動させる）。右中葉（前方に位置）の排痰には左側を上にした側臥位＋軽度前傾位が適切。右下葉なら右側を上に。",
    tags: ["排痰体位", "肺炎", "体位ドレナージ"]
  },

  // ---- 酸塩基平衡 ----
  {
    id: "R015",
    round: 53, session: "午後", number: 35,
    category: "respiratory",
    subcategory: "酸塩基平衡",
    question: "動脈血ガス分析結果がpH 7.32、PaCO₂ 33Torr、PaO₂ 83Torr、HCO₃⁻ 17mEq/Lである場合、最も考えられる病態はどれか。",
    choices: [
      "呼吸性アシドーシス",
      "呼吸性アルカローシス",
      "代謝性アシドーシス",
      "代謝性アルカローシス",
      "混合性アシドーシス"
    ],
    answers: [3],
    difficulty: 3,
    explanation: "判断手順: ①pH 7.32 < 7.35 → アシドーシス。②PaCO₂ 33Torr（低い）→ 呼吸性アルカローシス方向＝代償。③HCO₃⁻ 17mEq/L（低い）→ 代謝性アシドーシス原発。よって代謝性アシドーシス（呼吸性代償あり）。原因は腎不全・下痢・ケトアシドーシスなど。",
    tags: ["酸塩基平衡", "動脈血ガス", "アシドーシス", "代謝性"]
  },
  {
    id: "R016",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "酸塩基平衡",
    question: "pH 7.50、PaCO₂ 50Torr、HCO₃⁻ 37mEq/Lの血液ガスデータの解釈として正しいのはどれか。",
    choices: [
      "呼吸性アシドーシス（代謝性代償あり）",
      "代謝性アルカローシス（呼吸性代償あり）",
      "呼吸性アルカローシス",
      "代謝性アシドーシス",
      "正常"
    ],
    answers: [2],
    difficulty: 3,
    explanation: "①pH 7.50 > 7.45 → アルカローシス。②HCO₃⁻ 37mEq/L（高い）→ 代謝性アルカローシス原発。③PaCO₂ 50Torr（高い）→ 呼吸性アシドーシス方向＝代償（換気を抑制してCO₂を貯める）。よって代謝性アルカローシス（呼吸性代償あり）。原因は嘔吐・利尿剤など。",
    tags: ["酸塩基平衡", "動脈血ガス", "アルカローシス", "代謝性"]
  },
  {
    id: "R017",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "酸塩基平衡",
    question: "COPD急性増悪で想定される動脈血ガス所見として正しいのはどれか。",
    choices: [
      "pH上昇、PaCO₂低下",
      "pH低下、PaCO₂上昇",
      "pH正常、PaCO₂正常",
      "pH上昇、PaCO₂上昇",
      "pH低下、PaCO₂低下"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "COPD急性増悪では換気量が低下しCO₂が貯留する（高CO₂血症）。PaCO₂上昇→H₂CO₃増加→pH低下（呼吸性アシドーシス）。慢性安定期のCOPDでは腎臓でのHCO₃⁻貯留による代謝性代償でpHはやや正常に近づいている。",
    tags: ["COPD", "酸塩基平衡", "呼吸性アシドーシス", "高CO2血症"]
  },

  // ---- 人工呼吸・酸素療法 ----
  {
    id: "R018",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "人工呼吸・酸素療法",
    question: "在宅酸素療法（HOT）の適応として正しいのはどれか。",
    choices: [
      "PaO₂ ≤ 70Torr",
      "PaO₂ ≤ 60Torr",
      "SpO₂ ≤ 95%",
      "PaO₂ ≤ 80Torr",
      "PaCO₂ ≥ 45Torr"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "HOTの主な適応はPaO₂ ≤ 60Torr（SpO₂ ≤ 90%に相当）の慢性呼吸不全。ただしPaO₂ 60〜70Torr台でも肺高血圧や右心不全・多血症を合併する場合は適応となる。",
    tags: ["HOT", "在宅酸素療法", "適応", "PaO2"]
  },
  {
    id: "R019",
    round: 53, session: "午後", number: 49,
    category: "respiratory",
    subcategory: "人工呼吸・酸素療法",
    question: "人工呼吸器を使用している重症心身障害児の気管吸引で正しいのはどれか。",
    choices: [
      "吸引圧は50mmHg以上にする",
      "1回の吸引時間は30秒以上かける",
      "吸引カテーテルは気管分岐部を超えて挿入する",
      "吸引前後にSpO₂を確認する",
      "吸引は毎時間行う"
    ],
    answers: [4],
    difficulty: 2,
    explanation: "気管吸引の重要原則: 吸引前後のSpO₂確認（低酸素を予防）、1回の吸引時間は10〜15秒以内、吸引圧は150〜200mmHg以下、カテーテルは気管分岐部を超えない（粘膜損傷防止）。頻度は必要に応じて行い、定時では行わない。",
    tags: ["気管吸引", "人工呼吸器", "SpO2", "吸引操作"]
  },
  {
    id: "R020",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "人工呼吸・酸素療法",
    question: "COPD患者への酸素投与で注意が必要な理由として正しいのはどれか。",
    choices: [
      "酸素投与でCOPD患者の肺が過膨張する",
      "CO₂ナルコーシスを誘発する危険がある",
      "酸素投与で気道が収縮する",
      "高流量酸素が心臓に負担をかける",
      "酸素投与で呼吸数が増加する"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "慢性高CO₂血症のCOPDでは呼吸中枢がCO₂でなく低酸素を呼吸刺激として使用している（低酸素ドライブ）。高濃度酸素投与でこの刺激がなくなり換気低下→CO₂貯留→CO₂ナルコーシス（意識障害・呼吸停止）のリスクがある。",
    tags: ["COPD", "酸素療法", "CO2ナルコーシス", "低酸素ドライブ"]
  },

  // ---- ALS・神経筋疾患の呼吸リハ ----
  {
    id: "R021",
    round: 47, session: "午前", number: 45,
    category: "respiratory",
    subcategory: "神経筋疾患と呼吸",
    question: "呼吸機能が低下してきた筋萎縮性側索硬化症（ALS）患者に対する呼吸理学療法で適切なのはどれか。",
    choices: [
      "胸郭のストレッチ",
      "口すぼめ呼吸の指導",
      "呼気時の胸郭圧迫",
      "腹式呼吸の指導",
      "有酸素運動"
    ],
    answers: [1],
    difficulty: 3,
    explanation: "ALS（筋萎縮性側索硬化症）は進行性の神経変性疾患。呼吸筋が障害されるため、腹式呼吸は横隔膜を酷使し不適切。口すぼめ呼吸はCOPDに有効だがALSでは適応が限られる。有酸素運動は体力消耗のリスク。胸郭のストレッチは胸郭可動性を維持し換気効率を助けるため適切。",
    tags: ["ALS", "筋萎縮性側索硬化症", "呼吸理学療法", "胸郭ストレッチ"]
  },
  {
    id: "R022",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "神経筋疾患と呼吸",
    question: "Duchenne型筋ジストロフィーの呼吸管理で正しいのはどれか。2つ選べ。",
    choices: [
      "呼吸筋の積極的な筋力強化が有効",
      "夜間の低換気が先行して出現する",
      "在宅での非侵襲的陽圧換気（NPPV）が有効",
      "咳嗽介助（MAC）は禁忌",
      "肺活量が低下しても酸素投与のみで管理する"
    ],
    answers: [2, 3],
    difficulty: 3,
    explanation: "Duchenne型筋ジストロフィーでは夜間REM睡眠中の低換気から始まり、日中の呼吸不全に進行する。NPPVは侵襲が少なく有効な呼吸補助法。咳嗽介助（MAC=mechanically assisted coughing）は排痰を助け肺炎予防に有効。",
    tags: ["Duchenne型筋ジストロフィー", "NPPV", "呼吸管理", "夜間低換気"]
  },

  // ---- 排痰 ----
  {
    id: "R023",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "排痰法",
    question: "体位ドレナージの適応となるのはどれか。2つ選べ。",
    choices: [
      "気胸（治療前）",
      "肺膿瘍",
      "急性肺水腫",
      "気管支拡張症",
      "肺高血圧（重篤）"
    ],
    answers: [2, 4],
    difficulty: 2,
    explanation: "体位ドレナージは気道分泌物（痰）が多い疾患に適応。肺膿瘍・気管支拡張症は大量の痰産生があり適応。禁忌: 未治療の気胸、急性肺水腫（重症）、頭蓋内圧亢進、活動性の喀血など。急性肺水腫では肺水の移動が症状を悪化させる。",
    tags: ["体位ドレナージ", "排痰法", "適応", "禁忌"]
  },
  {
    id: "R024",
    round: 0, session: "", number: 0,
    category: "respiratory",
    subcategory: "排痰法",
    question: "排痰を促す手技で正しいのはどれか。",
    choices: [
      "呼吸介助は吸気時に胸郭を圧迫する",
      "スクイージングは呼気時に胸郭を圧迫する",
      "ハフィングは強制吸気を繰り返す",
      "ACBTは1種類の手技のみで構成される",
      "AARC推奨の吸引は痰の有無に関わらず定時実施"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "スクイージング（スクイーズ）は呼気時に胸郭を圧迫して気道内の痰を移動させる手技。呼吸介助も呼気時に行う。ハフィングは声門を開けたまま強制呼気（「ハッ」と吐く）。ACBT（active cycle of breathing technique）は呼吸調節・胸郭拡張・huffingの組み合わせ。吸引は必要時のみ。",
    tags: ["排痰法", "スクイージング", "ハフィング", "ACBT"]
  },

  // ===========================
  // 循環器系
  // ===========================

  // ---- 心電図 ----
  {
    id: "C001",
    round: 53, session: "午前", number: 2,
    category: "cardiovascular",
    subcategory: "心電図",
    question: "心電図の所見として正しいのはどれか。2つ選べ。\n① 心房細動 ② 洞性徐脈 ③ 心室性期外収縮 ④ 心房性期外収縮 ⑤ 発作性上室性頻拍\n\n心房細動の特徴として正しいのはどれか。",
    choices: [
      "P波が消失し、f波（細動波）が出現する",
      "QRS幅が延長する",
      "RR間隔が整である",
      "P波が正常に存在する",
      "突然の発症はない"
    ],
    answers: [1],
    difficulty: 1,
    explanation: "心房細動はP波が消失し、基線に不規則で細かいf波（心房細動波）が出現する。RR間隔は不整（完全不整）が特徴。QRS幅は通常正常（心室内伝導は正常）。洞性徐脈は心拍数60未満でP波正常。",
    tags: ["心電図", "心房細動", "f波", "P波消失"]
  },
  {
    id: "C002",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心電図",
    question: "心室性期外収縮（VPC）の心電図所見として正しいのはどれか。2つ選べ。",
    choices: [
      "P波の後に幅広いQRSが出現する",
      "代償性休止期を伴う",
      "QRS幅は0.10秒未満",
      "T波は正常方向",
      "幅広い奇異形QRS（0.12秒以上）"
    ],
    answers: [2, 5],
    difficulty: 2,
    explanation: "VPCはP波と無関係に心室から発生する異所性興奮。特徴は①P波なし、②幅広い奇異形QRS（0.12秒以上）、③T波がQRSと逆方向、④代償性休止期（次の洞調律まで間隔延長）。上室性期外収縮はQRS幅正常。",
    tags: ["心電図", "心室性期外収縮", "VPC", "代償性休止期"]
  },
  {
    id: "C003",
    round: 53, session: "午後", number: 64,
    category: "cardiovascular",
    subcategory: "心電図",
    question: "心電図の波形で正しいのはどれか。",
    choices: [
      "P波は心室筋の脱分極を反映する",
      "QRS波は心房筋の脱分極を反映する",
      "T波は心室筋の再分極を反映する",
      "PR間隔は心室内伝導時間を示す",
      "QT間隔はP波からT波の終わりまでの時間"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "P波=心房筋の脱分極、QRS=心室筋の脱分極、T波=心室筋の再分極。PR間隔=房室伝導時間（正常0.12〜0.20秒）。QT間隔=Q波始まりからT波終わりまで（心室の脱分極〜再分極全体）。",
    tags: ["心電図", "P波", "QRS", "T波", "波形"]
  },

  // ---- 虚血性心疾患 ----
  {
    id: "C004",
    round: 53, session: "午前", number: 39,
    category: "cardiovascular",
    subcategory: "虚血性心疾患",
    question: "虚血性心疾患に対する運動療法が禁忌となるのはどれか。2つ選べ。",
    choices: [
      "安定労作性狭心症",
      "不安定狭心症",
      "陳旧性心筋梗塞の安定期",
      "急性心筋梗塞",
      "経皮的冠動脈形成術後の回復期"
    ],
    answers: [2, 4],
    difficulty: 2,
    explanation: "絶対禁忌: 急性心筋梗塞（発症直後）、不安定狭心症（安静時や軽労作で発症）。安定労作性狭心症や陳旧性心筋梗塞の安定期、PCI後回復期は心臓リハの適応。ACSM基準でも不安定狭心症と急性心筋梗塞は運動禁忌。",
    tags: ["虚血性心疾患", "運動禁忌", "不安定狭心症", "急性心筋梗塞"]
  },
  {
    id: "C005",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "虚血性心疾患",
    question: "狭心症と心筋梗塞の鑑別として正しいのはどれか。",
    choices: [
      "狭心症の胸痛はニトログリセリンで改善しない",
      "心筋梗塞の胸痛は通常30分以内に消失する",
      "心筋梗塞ではトロポニンが上昇する",
      "狭心症では心電図ST変化はみられない",
      "心筋梗塞ではニトログリセリンが著効する"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "心筋梗塞では心筋壊死によりトロポニンI/T（CK-MBも）が上昇する（発症4〜6時間後から）。狭心症の胸痛はニトログリセリンで改善する（心筋梗塞は無効）。心筋梗塞の胸痛は30分以上持続する（狭心症は通常15分以内）。",
    tags: ["心筋梗塞", "狭心症", "鑑別", "トロポニン", "ニトログリセリン"]
  },
  {
    id: "C006",
    round: 47, session: "午前", number: 17,
    category: "cardiovascular",
    subcategory: "虚血性心疾患",
    question: "心電図でST上昇がみられる誘導から障害部位を推定する場合、前壁中隔梗塞を示す誘導はどれか。2つ選べ。",
    choices: [
      "II, III, aVF",
      "I, aVL",
      "V1, V2, V3",
      "V4, V5, V6",
      "aVR"
    ],
    answers: [3, 4],
    difficulty: 3,
    explanation: "心筋梗塞の責任部位と誘導: 前壁中隔=V1〜V4（前下行枝）、前側壁=V4〜V6、I、aVL（対角枝）、下壁=II、III、aVF（右冠動脈）、後壁=V1〜V2のST低下（右冠動脈・回旋枝）。",
    tags: ["心電図", "ST上昇", "心筋梗塞", "部位診断"]
  },

  // ---- 心不全 ----
  {
    id: "C007",
    round: 53, session: "午後", number: 20,
    category: "cardiovascular",
    subcategory: "心不全",
    question: "71歳の男性。うっ血性心不全で入院2日後の医療面接で確認すべき症状として重要度が高いのはどれか。",
    choices: [
      "食欲の変化",
      "起坐呼吸の有無",
      "排便の状態",
      "趣味・生活背景",
      "職業歴"
    ],
    answers: [2],
    difficulty: 1,
    explanation: "うっ血性心不全の評価で重要な症状: 起坐呼吸（仰臥位で呼吸困難→左心不全による肺うっ血）、夜間発作性呼吸困難、浮腫（右心不全）、咳・痰・血痰（左心不全による肺水腫）。離床前に心不全の安定を確認することが最重要。",
    tags: ["心不全", "うっ血性心不全", "起坐呼吸", "肺うっ血", "評価"]
  },
  {
    id: "C008",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心不全",
    question: "左心不全に特徴的な症状として正しいのはどれか。2つ選べ。",
    choices: [
      "頸静脈怒張",
      "肝腫大",
      "起坐呼吸",
      "夜間発作性呼吸困難",
      "下腿浮腫（最初期）"
    ],
    answers: [3, 4],
    difficulty: 2,
    explanation: "左心不全=左心ポンプ機能低下→肺うっ血→呼吸器症状（起坐呼吸、夜間発作性呼吸困難、労作性呼吸困難、ピンク色泡沫状痰）。右心不全=体静脈うっ血→全身浮腫・肝腫大・頸静脈怒張・腹水。",
    tags: ["左心不全", "右心不全", "起坐呼吸", "夜間発作性呼吸困難"]
  },
  {
    id: "C009",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心不全",
    question: "NYHA心機能分類でIII度に相当する状態はどれか。",
    choices: [
      "心疾患があるが身体活動に制限なし",
      "軽度の身体活動で症状出現",
      "高度な身体活動で症状出現",
      "安静時でも症状あり",
      "通常の身体活動で著しい症状出現"
    ],
    answers: [5],
    difficulty: 2,
    explanation: "NYHA心機能分類: I度=制限なし、II度=中等度以上の活動で症状、III度=軽度の活動で症状（通常の歩行や日常動作で息切れ）、IV度=安静時も症状。III度は「通常の身体活動で著しく制限される」が正確な表現。",
    tags: ["NYHA分類", "心機能分類", "心不全", "重症度"]
  },

  // ---- 先天性心疾患・弁膜症 ----
  {
    id: "C010",
    round: 53, session: "午前", number: 85,
    category: "cardiovascular",
    subcategory: "先天性心疾患",
    question: "Fallot四徴症で起こる血管異常として正しいのはどれか。",
    choices: [
      "大動脈縮窄",
      "肺動脈狭窄",
      "大動脈弁狭窄",
      "肺動脈弁閉鎖不全",
      "僧帽弁狭窄"
    ],
    answers: [2],
    difficulty: 1,
    explanation: "Fallot四徴症の4つの特徴: ①肺動脈狭窄、②心室中隔欠損（VSD）、③大動脈騎乗（大動脈がVSD上に乗る）、④右心室肥大。右→左シャントによるチアノーゼが特徴。蹲踞（しゃがみ込み）で症状軽減。",
    tags: ["Fallot四徴症", "先天性心疾患", "チアノーゼ", "肺動脈狭窄"]
  },
  {
    id: "C011",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "先天性心疾患",
    question: "左→右シャントを呈する先天性心疾患として正しいのはどれか。2つ選べ。",
    choices: [
      "Fallot四徴症",
      "心室中隔欠損症（VSD）",
      "大血管転位症",
      "心房中隔欠損症（ASD）",
      "三尖弁閉鎖症"
    ],
    answers: [2, 4],
    difficulty: 2,
    explanation: "左→右シャント（非チアノーゼ性）: VSD・ASD・動脈管開存症（PDA）。これらは過多の肺血流で肺高血圧をきたし、進行するとEisenmenger症候群（右→左シャント転換）に。右→左シャント（チアノーゼ性）: Fallot四徴症・大血管転位症・三尖弁閉鎖症。",
    tags: ["先天性心疾患", "シャント", "チアノーゼ", "VSD", "ASD"]
  },
  {
    id: "C012",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "弁膜症",
    question: "僧帽弁狭窄症の特徴として正しいのはどれか。",
    choices: [
      "拡張期雑音を聴取する",
      "収縮期雑音を聴取する",
      "大動脈弁域で最もよく聴取される",
      "左心室の容量負荷が主な病態",
      "高齢者の石灰化が主因"
    ],
    answers: [1],
    difficulty: 2,
    explanation: "僧帽弁狭窄症（MS）は左房から左室への流入が障害→拡張期（心室拡張時）に雑音。拡張期ランブル＋開放音が特徴。左房拡大→心房細動のリスク。リウマチ熱が主因（若年〜中年）。大動脈弁狭窄（AS）は収縮期雑音（右鎖骨下に放散）。",
    tags: ["僧帽弁狭窄症", "弁膜症", "拡張期雑音", "心雑音"]
  },

  // ---- DVT・肺塞栓 ----
  {
    id: "C013",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "DVT・肺塞栓",
    question: "深部静脈血栓症（DVT）のリスク因子として正しいのはどれか。2つ選べ。",
    choices: [
      "長期臥床",
      "過度の水分摂取",
      "術後の早期離床",
      "悪性腫瘍",
      "定期的な歩行運動"
    ],
    answers: [1, 4],
    difficulty: 1,
    explanation: "DVTのVirchow三徴: ①血流停滞（長期臥床・麻痺・術後）、②血管内皮障害（外傷・術後）、③凝固能亢進（悪性腫瘍・脱水・妊娠・経口避妊薬）。早期離床・十分な水分摂取・弾性ストッキングはDVT予防。",
    tags: ["DVT", "深部静脈血栓症", "リスク因子", "Virchow三徴"]
  },
  {
    id: "C014",
    round: 53, session: "午後", number: 15,
    category: "cardiovascular",
    subcategory: "DVT・肺塞栓",
    question: "58歳の女性。子宮頸癌手術後にリンパ浮腫が出現し、安静臥位で右下肢に浮腫・疼痛があった。リンパ浮腫の理学療法として正しいのはどれか。",
    choices: [
      "中枢側から末梢方向にリンパ液を誘導するマッサージ",
      "弾性包帯を巻いた状態での患肢の積極的運動",
      "患肢の冷却（アイスパック）",
      "収縮期血圧を超える圧力での間欠的圧迫法",
      "患肢の挙上は禁忌"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "リンパ浮腫の複合的理学療法（CDT）: ①用手的リンパドレナージ（末梢→中枢方向）、②多層包帯法、③運動療法（弾性包帯下での関節運動）、④スキンケア。患肢の挙上はリンパ還流を促進。禁忌: 冷却（リンパ流を低下させる）、収縮期血圧超の圧力。",
    tags: ["リンパ浮腫", "複合的理学療法", "用手リンパドレナージ", "CDT"]
  },
  {
    id: "C015",
    round: 47, session: "午前", number: 33,
    category: "cardiovascular",
    subcategory: "DVT・肺塞栓",
    question: "リンパ浮腫に対する理学療法で適切なのはどれか。2つ選べ。",
    choices: [
      "中枢側から末梢方向ヘリンパ液を誘導するマッサージ",
      "クライオセラピー",
      "収縮期血圧を超える圧での間欠的圧迫法",
      "弾性包帯圧迫下での患肢の運動",
      "患肢の挙上"
    ],
    answers: [4, 5],
    difficulty: 2,
    explanation: "リンパ浮腫への適切な治療: 弾性包帯・弾性ストッキングによる圧迫下での運動（筋ポンプ作用でリンパ還流促進）、患肢の挙上（重力によるリンパ還流促進）。用手リンパドレナージは末梢→中枢方向。冷却はリンパ循環を低下させ禁忌。",
    tags: ["リンパ浮腫", "理学療法", "弾性包帯", "挙上"]
  },

  // ---- 動脈疾患 ----
  {
    id: "C016",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "動脈疾患",
    question: "閉塞性動脈硬化症（ASO）のFontaine分類でII度に相当するのはどれか。",
    choices: [
      "無症状",
      "間欠性跛行",
      "安静時疼痛",
      "潰瘍・壊疽",
      "浮腫・チアノーゼ"
    ],
    answers: [2],
    difficulty: 1,
    explanation: "Fontaine分類: I度=無症状（冷感・しびれのみ）、II度=間欠性跛行（歩行で下肢痛、休むと改善）、III度=安静時疼痛（特に夜間・下肢挙上で増悪）、IV度=潰瘍・壊疽（組織壊死）。",
    tags: ["ASO", "閉塞性動脈硬化症", "Fontaine分類", "間欠性跛行"]
  },
  {
    id: "C017",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "動脈疾患",
    question: "足関節上腕血圧比（ABI）の解釈で正しいのはどれか。",
    choices: [
      "正常値は0.9未満",
      "0.9以下で末梢動脈疾患（PAD）を疑う",
      "1.3以上でも正常の範囲",
      "測定には超音波ドプラは不要",
      "上腕血圧を足首血圧で割る"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "ABI=足首収縮期血圧÷上腕収縮期血圧。正常は0.9〜1.3。0.9以下でPAD（末梢動脈疾患）を疑い虚血の重症度と相関。0.41〜0.70は中等度、0.40以下は重篤な虚血。1.3以上は動脈硬化による石灰化で誤って高値（糖尿病・透析患者に多い）。",
    tags: ["ABI", "足関節上腕血圧比", "ASO", "末梢動脈疾患"]
  },
  {
    id: "C018",
    round: 53, session: "午前", number: 8,
    category: "cardiovascular",
    subcategory: "動脈疾患",
    question: "68歳の男性。胸部大動脈解離（Stanford分類B型）に対して経カテーテル的ステントグラフト内挿術が行われたところ、術後に麻痺症状がみられた。Stanford分類でのA型とB型の違いとして正しいのはどれか。",
    choices: [
      "A型は下行大動脈のみの解離",
      "B型は上行大動脈を含む解離",
      "A型は上行大動脈を含む解離で緊急手術適応",
      "B型は緊急手術が基本",
      "どちらも保存療法が優先"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "Stanford分類: A型=上行大動脈を含む解離（最重症・緊急外科手術が必要）、B型=上行大動脈を含まない（下行大動脈のみ・原則保存療法、合併症あれば介入）。B型で脊髄への血流障害→対麻痺が起こりうる。",
    tags: ["大動脈解離", "Stanford分類", "A型", "B型"]
  },

  // ---- 運動負荷・METs ----
  {
    id: "C019",
    round: 53, session: "午前", number: 15,
    category: "cardiovascular",
    subcategory: "運動負荷・METs",
    question: "19歳の男性。自転車エルゴメーターを用いた運動負荷試験（CPX）で、酸素摂取量を漸増させたときの特徴として、無酸素性閾値（AT）の指標として正しいのはどれか。",
    choices: [
      "換気量（VE）が直線的に増加し続ける",
      "換気当量（VE/VO₂）が急激に上昇し始める",
      "呼気CO₂分圧（PETCO₂）が上昇し続ける",
      "心拍数が最大値に達する",
      "血圧が急激に低下する"
    ],
    answers: [2],
    difficulty: 3,
    explanation: "AT（無酸素性閾値/乳酸性閾値）の判定: V-slopeでVCO₂がVO₂に対して急増する点、または換気当量（VE/VO₂）が急上昇し始めるが換気当量（VE/VCO₂）はまだ増加しない点。乳酸が急増し始め、呼吸で代謝性アシドーシスを代償するためVE/VO₂が上昇。",
    tags: ["CPX", "AT", "無酸素性閾値", "換気当量", "運動負荷試験"]
  },
  {
    id: "C020",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "運動負荷・METs",
    question: "日常生活動作のMETs値として正しい組み合わせはどれか。",
    choices: [
      "安静臥位：3 METs",
      "普通歩行（3km/h）：3 METs",
      "ゆっくりした歩行：5 METs",
      "自転車こぎ（ゆっくり）：1 MET",
      "食事：4 METs"
    ],
    answers: [2],
    difficulty: 2,
    explanation: "主なMETs値: 安静臥位=1 MET、座位での食事・書字=1.5 METs、ゆっくり歩行=2 METs、普通歩行（3〜4km/h）=3 METs、速歩（5km/h）=4〜5 METs、自転車（ゆっくり）=4 METs、水泳=6〜8 METs。",
    tags: ["METs", "運動強度", "日常生活活動", "代謝当量"]
  },
  {
    id: "C021",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "運動負荷・METs",
    question: "Borgスケール（RPE）に関して正しいのはどれか。",
    choices: [
      "スケールは0〜20の20段階",
      "スケール13（ちょうどきつい）は約85%の最大心拍数に相当する",
      "スケール値に10を掛けると概ねの心拍数になる",
      "心拍数が測定できない患者には使用できない",
      "スケールは6〜20の範囲"
    ],
    answers: [5],
    difficulty: 2,
    explanation: "Borgスケール（RPE）は6〜20の15段階。スケール値に10を掛けると概ねの心拍数（例：13×10=130拍/分）。心臓リハでは通常11〜13（楽〜ちょうどきつい）を目標。β遮断薬使用時など心拍数で運動強度を管理できない患者に特に有用。",
    tags: ["Borgスケール", "RPE", "自覚的運動強度", "心臓リハビリ"]
  },

  // ---- 心臓リハビリ ----
  {
    id: "C022",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心臓リハビリ",
    question: "心臓リハビリテーションのフェーズとして正しいのはどれか。",
    choices: [
      "Phase I（入院期）は退院後の維持期を指す",
      "Phase II（回復期）は入院中の急性期を指す",
      "Phase I（入院期）は急性期から退院まで",
      "Phase IIIは退院後3ヶ月以内の集中期",
      "フェーズの区別は心筋梗塞には適用されない"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "心臓リハビリのフェーズ: Phase I（入院期・急性期リハ）=発症〜退院、Phase II（外来期・回復期リハ）=退院〜3〜6ヶ月、Phase III（維持期）=生涯継続。段階的に運動強度を上げ、再発予防・QOL向上を目指す。",
    tags: ["心臓リハビリ", "フェーズ", "Phase I", "Phase II", "急性期"]
  },
  {
    id: "C023",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心臓リハビリ",
    question: "急性心筋梗塞のPhase I（入院期）リハビリテーションで正しいのはどれか。",
    choices: [
      "発症直後から最大強度運動を開始する",
      "運動療法は退院後のPhase IIから開始する",
      "段階的に離床を進め、歩行訓練を行う",
      "心電図モニタリングは不要",
      "スワン・ガンツカテーテル中でも歩行練習を優先する"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "Phase Iリハは発症後早期（血行動態安定後）から段階的離床。ベッド上での四肢運動→端座位→立位→歩行と進める。常に心電図モニタリング下で実施。禁忌（不安定な心不全、重篤不整脈、安静時胸痛など）がないことを確認してから開始。",
    tags: ["心臓リハビリ", "Phase I", "急性心筋梗塞", "段階的離床"]
  },
  {
    id: "C024",
    round: 0, session: "", number: 0,
    category: "cardiovascular",
    subcategory: "心臓リハビリ",
    question: "運動療法の中止基準（American College of Sports Medicine）として適切なのはどれか。2つ選べ。",
    choices: [
      "運動時の収縮期血圧が160mmHgになった",
      "HR（心拍数）が安静時より20bpm増加した",
      "運動中の胸痛の出現",
      "Borgスケールが13（ちょうどきつい）になった",
      "収縮期血圧が運動中に低下（10mmHg以上）"
    ],
    answers: [3, 5],
    difficulty: 2,
    explanation: "運動中止基準: 胸痛・狭心症症状、著明な息切れ・チアノーゼ、失調・めまい、収縮期血圧の10mmHg以上の低下（血行動態悪化）、重篤な不整脈（VT・VFなど）、Borgスケール15以上（非常につらい）。収縮期血圧160mmHgや軽度心拍数増加は通常中止基準にならない。",
    tags: ["運動療法", "中止基準", "ACSM", "安全管理"]
  },

  // ---- ショック・緊急 ----
  {
    id: "C025",
    round: 53, session: "午後", number: 77,
    category: "cardiovascular",
    subcategory: "緊急・ショック",
    question: "ショックの発症初期に徐脈がみられるのはどれか。",
    choices: [
      "出血性ショック",
      "敗血症性ショック",
      "アナフィラキシーショック",
      "心原性ショック",
      "神経原性ショック"
    ],
    answers: [5],
    difficulty: 3,
    explanation: "ほとんどのショックでは代償として頻脈が出現。神経原性ショック（脊髄損傷・神経遮断による交感神経遮断）では徐脈・低血圧・血管拡張が特徴（交感神経が遮断されるため副交感神経優位）。迷走神経性（血管迷走神経性）失神も徐脈を呈する。",
    tags: ["ショック", "徐脈", "神経原性ショック", "脊髄損傷"]
  },
  {
    id: "C026",
    round: 53, session: "午後", number: 11,
    category: "cardiovascular",
    subcategory: "糖尿病・代謝",
    question: "52歳の男性。2型糖尿病で足のしびれがある。検査では空腹時血糖305mg/dL、尿検査でケトン体陽性であった。この患者に対する理学療法開始の判断として最も適切なのはどれか。",
    choices: [
      "血糖値が200mg/dL以下になれば開始可能",
      "空腹時血糖305mg/dLでも運動療法は有益",
      "ケトン体陽性かつ高血糖状態での運動は禁忌",
      "インスリン投与中は運動療法を禁止する",
      "しびれがある場合は運動療法を禁止する"
    ],
    answers: [3],
    difficulty: 2,
    explanation: "糖尿病の運動療法禁忌: 空腹時血糖250mg/dL以上かつケトン体陽性（インスリン絶対不足状態）、高血糖（300mg/dL以上）。この状態での運動はさらなるケトアシドーシス増悪のリスク。まず薬物療法で血糖コントロールを行ってから運動開始。",
    tags: ["糖尿病", "運動療法", "禁忌", "ケトアシドーシス", "血糖管理"]
  },

  // ---- 追加：呼吸器系 ----
  {
    id: "R025",
    round: 50, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "%肺活量（%VC）と1秒率（FEV₁/FVC%）の組み合わせで、混合性換気障害を示すのはどれか。",
    choices: ["%VC ≥ 80%、FEV₁/FVC% ≥ 70%","%VC < 80%、FEV₁/FVC% ≥ 70%","%VC ≥ 80%、FEV₁/FVC% < 70%","%VC < 80%、FEV₁/FVC% < 70%","%VC < 80%、FEV₁/FVC% < 60%（自動正解）"],
    answers: [4],
    difficulty: 2,
    explanation: "換気障害の分類: 正常=%VC≥80% かつ FEV₁/FVC%≥70%。拘束性=%VC<80% かつ FEV₁/FVC%≥70%（肺が小さい）。閉塞性=%VC≥80% かつ FEV₁/FVC%<70%（流速低下）。混合性=%VC<80% かつ FEV₁/FVC%<70%（両方異常）。",
    tags: ["スパイロメトリー", "呼吸機能検査", "混合性換気障害", "拘束性", "閉塞性"]
  },
  {
    id: "R026",
    round: 49, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "動脈血酸素分圧（PaO₂）と動脈血酸素飽和度（SaO₂）の関係（酸素解離曲線）について正しいのはどれか。",
    choices: ["PaO₂ 60Torr でSaO₂はほぼ90%","PaO₂ 40Torr でSaO₂はほぼ95%","酸素解離曲線はS字型でなく直線的","体温上昇で曲線は左方移動する","pH低下で酸素親和性が増加する"],
    answers: [1],
    difficulty: 2,
    explanation: "酸素解離曲線はS字（シグモイド）型。PaO₂60Torr≒SaO₂90%が重要な臨床的閾値（これ以下で急激にSaO₂低下）。右方移動（酸素放出増加）の要因: 体温上昇、pH低下、PaCO₂上昇、2,3-DPG増加。左方移動（酸素親和性増加）: 体温低下、pH上昇。",
    tags: ["酸素解離曲線", "PaO2", "SpO2", "SaO2", "呼吸機能検査"]
  },
  {
    id: "R027",
    round: 51, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "COPD・呼吸リハビリ",
    question: "COPDに対するパルスオキシメトリー（SpO₂）管理で正しいのはどれか。",
    choices: ["COPDでは常にSpO₂が低下しているため測定不要","SpO₂ 88〜90%以上が維持できれば運動続行の目安となる","SpO₂はPaO₂と直接比例するため高値なら問題ない","貧血があると実際より高値を示す","末梢循環不全があると実際より高値を示す"],
    answers: [2],
    difficulty: 2,
    explanation: "COPD運動療法中のSpO₂管理: 88〜90%以上を維持することが推奨される。SpO₂<85〜88%で運動中止。SpO₂はPaO₂と曲線的（非線形）に対応。末梢循環不全では測定値が不正確（低値側）になりやすい。貧血では測定値への影響はほとんどない。",
    tags: ["SpO2", "パルスオキシメトリー", "COPD", "運動中止基準"]
  },
  {
    id: "R028",
    round: 52, session: "午後", number: 0,
    category: "respiratory",
    subcategory: "気管支喘息",
    question: "気管支喘息の長期管理薬として第一選択となるのはどれか。",
    choices: ["短時間作用性β₂刺激薬（SABA）の定期吸入","吸入ステロイド薬（ICS）","経口テオフィリン薬","抗コリン薬の吸入","全身性ステロイドの定期投与"],
    answers: [2],
    difficulty: 1,
    explanation: "喘息長期管理の基本は吸入ステロイド（ICS）で気道炎症を抑制。SABAは発作時の短期救済薬（定期投与は禁忌）。テオフィリンは副作用が多く補助的使用。全身性ステロイドの長期投与は骨粗鬆症・易感染性などの副作用があるため重症例のみ。",
    tags: ["気管支喘息", "吸入ステロイド", "長期管理", "SABA", "ICS"]
  },
  {
    id: "R029",
    round: 48, session: "午後", number: 0,
    category: "respiratory",
    subcategory: "肺炎・間質性肺炎",
    question: "誤嚥性肺炎の好発部位として正しいのはどれか（仰臥位の場合）。",
    choices: ["右上葉前区","左上葉","右下葉上区（S6）","左下葉","右中葉"],
    answers: [3],
    difficulty: 2,
    explanation: "誤嚥性肺炎の好発部位は体位による。仰臥位（背臥位）では右下葉上区（S6）が最多（重力方向で気管支分岐が最も垂直）。座位・半座位では右下葉底区（S9・S10）に多い。右側が多いのは右主気管支が左より角度が垂直に近いため。",
    tags: ["誤嚥性肺炎", "好発部位", "排痰体位", "体位ドレナージ"]
  },
  {
    id: "R030",
    round: 54, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "人工呼吸・酸素療法",
    question: "非侵襲的陽圧換気療法（NPPV）の適応として正しいのはどれか。2つ選べ。",
    choices: ["意識障害（GCS≤8）がある患者","COPD急性増悪による急性呼吸不全","嘔吐・嘔気が著明な患者","心原性肺水腫","顔面外傷がある患者"],
    answers: [2, 4],
    difficulty: 2,
    explanation: "NPPVの適応: COPD急性増悪（最もエビデンスが高い）、心原性肺水腫（後負荷軽減効果も期待）。禁忌: 意識障害（誤嚥リスク）、嘔吐・嘔気（誤嚥リスク）、顔面外傷（マスク固定不可）、大量喀血。",
    tags: ["NPPV", "非侵襲的陽圧換気", "人工呼吸", "COPD", "心原性肺水腫"]
  },
  {
    id: "R031",
    round: 55, session: "午前", number: 0,
    category: "respiratory",
    subcategory: "排痰法",
    question: "ACBT（Active Cycle of Breathing Technique）の正しい手順はどれか。",
    choices: ["ハフィング→呼吸調節→胸郭拡張運動","呼吸調節→胸郭拡張運動→ハフィング","胸郭拡張運動→ハフィング→呼吸調節","ハフィング→胸郭拡張運動→呼吸調節","呼吸調節→ハフィング→胸郭拡張運動"],
    answers: [2],
    difficulty: 3,
    explanation: "ACBT: ①呼吸調節（BC: 安静呼吸でリラックス）→②胸郭拡張運動（TEE: 深い吸気3〜4回）→③ハフィング（FET: 声門開放での強制呼気）のサイクルを繰り返す。痰を末梢から中枢へ移動させ、最後にハフィングまたは咳嗽で排出。",
    tags: ["ACBT", "排痰法", "ハフィング", "胸郭拡張運動", "呼吸調節"]
  },
  {
    id: "R032",
    round: 53, session: "午後", number: 73,
    category: "respiratory",
    subcategory: "呼吸機能検査",
    question: "安静時の呼吸運動で正しいのはどれか。",
    choices: ["呼気は主に呼吸筋の収縮による","吸気は横隔膜と外肋間筋の収縮による","横隔膜は呼気時に収縮する","外肋間筋は呼気時に弛緩と収縮を繰り返す","安静呼気は腹筋群が主に担う"],
    answers: [2],
    difficulty: 1,
    explanation: "安静吸気: 横隔膜（主力）＋外肋間筋が収縮→胸腔容積増大→受動的に空気流入。安静呼気: 肺の弾性収縮力（受動的）で横隔膜・外肋間筋が弛緩→胸腔容積縮小。腹筋群・内肋間筋は努力呼気時に活動。1回換気量は約500mL。",
    tags: ["呼吸運動", "横隔膜", "外肋間筋", "安静呼吸", "呼吸生理"]
  },

  // ---- 追加：循環器系 ----
  {
    id: "C027",
    round: 49, session: "午前", number: 0,
    category: "cardiovascular",
    subcategory: "心電図",
    question: "心電図でPR間隔が0.24秒以上を示す場合、何を意味するか。",
    choices: ["心室内伝導障害","洞不全症候群","I度房室ブロック","完全右脚ブロック","WPW症候群"],
    answers: [3],
    difficulty: 2,
    explanation: "PR間隔（正常0.12〜0.20秒）の延長(>0.20秒): I度房室ブロック（房室伝導遅延だが全P波がQRSに続く）。II度: 一部のP波がQRSに伝導されない。III度（完全）: P波とQRSが完全に解離。WPW症候群はPR短縮＋δ波。",
    tags: ["心電図", "房室ブロック", "PR間隔", "I度房室ブロック"]
  },
  {
    id: "C028",
    round: 50, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "心電図",
    question: "右脚ブロック（RBBB）の心電図所見として正しいのはどれか。",
    choices: ["V1でrsR'パターン（M型/ウサギの耳）","V5・V6でR波の幅のみ広くなる","QRS幅は0.10秒未満","左側胸部誘導でS波が消失する","右軸偏位を必ず伴う"],
    answers: [1],
    difficulty: 2,
    explanation: "右脚ブロック（RBBB）: V1でrSR'型（M型/ウサギの耳）、V5・V6で幅広いS波、QRS幅≥0.12秒。左脚ブロック（LBBB）はV1でQS型・V5・V6で幅広いR波（M型）。脚ブロックはQRS幅延長（0.12秒以上）が特徴。",
    tags: ["心電図", "右脚ブロック", "RBBB", "QRS幅"]
  },
  {
    id: "C029",
    round: 47, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "心不全",
    question: "安定した慢性心不全患者の運動療法で正しいのはどれか。2つ選べ。",
    choices: ["NYHA IV度でも積極的に有酸素運動を行う","安定した慢性心不全はNYHA II〜III度が適応","有酸素運動は運動耐容能を改善する","レジスタンストレーニングは心不全に絶対禁忌","6分間歩行試験は心不全の評価に使用できない"],
    answers: [2, 3],
    difficulty: 2,
    explanation: "慢性心不全の運動療法: 安定した NYHA II〜III度が主な適応。有酸素運動で運動耐容能・QOL・予後を改善するエビデンスあり。軽度のレジスタンストレーニングも有効。NYHA IV度（安静時症状）は基本的に禁忌。6分間歩行試験は広く使用される。",
    tags: ["心不全", "NYHA", "運動療法", "有酸素運動", "6分間歩行"]
  },
  {
    id: "C030",
    round: 51, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "DVT・肺塞栓",
    question: "肺血栓塞栓症（PTE）の典型的な症状として正しいのはどれか。2つ選べ。",
    choices: ["徐脈","突然発症の胸痛","血圧上昇","突然発症の呼吸困難","発熱（38.5℃以上）が先行する"],
    answers: [2, 4],
    difficulty: 2,
    explanation: "肺血栓塞栓症（PTE）の3主徴: 呼吸困難（最多）、胸痛（胸膜性/梗塞性）、喀血。突然発症が特徴的。頻脈・低血圧・SpO₂低下もみられる。DVTを背景に発症することが多く、下肢の腫脹・疼痛を伴うことがある。",
    tags: ["肺塞栓", "PTE", "DVT", "突然発症", "呼吸困難"]
  },
  {
    id: "C031",
    round: 52, session: "午前", number: 0,
    category: "cardiovascular",
    subcategory: "動脈疾患",
    question: "閉塞性動脈硬化症（ASO）に対する歩行訓練で正しいのはどれか。",
    choices: ["Fontaine II度は絶対的禁忌","間欠性跛行に対して歩行訓練は禁忌","歩行訓練により疼痛なく歩ける距離が延長する","ABI > 0.5では運動療法は行えない","安静時疼痛（III度）は運動療法の最適な適応"],
    answers: [3],
    difficulty: 2,
    explanation: "ASO Fontaine II度（間欠性跛行）への歩行訓練は最も有効な保存療法。疼痛が出るまで歩き→休息→を繰り返す訓練で側副血行路が発達し、最大歩行距離が延長する。Fontaine III度（安静時疼痛）・IV度（潰瘍・壊疽）は禁忌。",
    tags: ["ASO", "間欠性跛行", "歩行訓練", "Fontaine分類", "運動療法"]
  },
  {
    id: "C032",
    round: 48, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "運動負荷・METs",
    question: "心臓リハビリテーションで用いるKarvonen法による目標心拍数の計算式はどれか。",
    choices: ["目標HR = 最大HR × 運動強度","目標HR = 安静時HR + (最大HR - 安静時HR) × 運動強度","目標HR = 220 - 年齢","目標HR = 安静時HR × 運動強度","目標HR = (最大HR + 安静時HR) ÷ 2"],
    answers: [2],
    difficulty: 2,
    explanation: "Karvonen法: 目標HR = 安静時HR + (HRreserve × 強度係数)。HRreserve = 最大HR - 安静時HR。例: 安静時60bpm、最大140bpm、50%強度 → 60 + (140-60) × 0.5 = 100bpm。220-年齢は最大心拍数の推定式（Karvonenとは別）。",
    tags: ["Karvonen法", "目標心拍数", "運動強度", "心臓リハビリ"]
  },
  {
    id: "C033",
    round: 54, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "心臓リハビリ",
    question: "急性心筋梗塞のリハビリテーションでステップアップの判断基準として正しいのはどれか。",
    choices: ["自覚症状があってもスケジュール通りに進める","安静時心拍数が110bpm以上でも進める","前のステップの運動で胸痛・呼吸困難がないこと","血圧が200/110mmHgでも活動量を増やす","SpO₂が88%でも問題なく進める"],
    answers: [3],
    difficulty: 2,
    explanation: "急性心筋梗塞のリハビリのステップアップ判断: ①前のステップで胸痛・呼吸困難・めまいがない、②HR増加が安静時比20bpm以内、③血圧が許容範囲内（収縮期<200、拡張期<110mmHg）、④SpO₂>90%、⑤不整脈の悪化なし。",
    tags: ["心臓リハビリ", "急性心筋梗塞", "ステップアップ", "中止基準", "Phase I"]
  },
  {
    id: "C034",
    round: 55, session: "午後", number: 0,
    category: "cardiovascular",
    subcategory: "緊急・ショック",
    question: "心原性ショックの特徴として正しいのはどれか。2つ選べ。",
    choices: ["皮膚は温かく乾燥している","頸静脈が怒張する","尿量が増加する","収縮期血圧が90mmHg未満に低下する","心拍数は減少する"],
    answers: [2, 4],
    difficulty: 2,
    explanation: "心原性ショック: 収縮期血圧<90mmHg、頻脈、皮膚は冷たく湿潤（冷汗・チアノーゼ）、乏尿、頸静脈怒張（右心不全合併時）、肺うっ血。出血性ショックとの違い: 心原性では頸静脈怒張あり、出血性では平坦。",
    tags: ["心原性ショック", "ショック", "低血圧", "頸静脈怒張", "心不全"]
  },
  {
    id: "C035",
    round: 53, session: "午後", number: 63,
    category: "cardiovascular",
    subcategory: "緊急・ショック",
    question: "副交感神経の作用として正しいのはどれか。",
    choices: ["心拍数の増加","末梢血管の収縮","気管支の拡張","心拍数の低下","血圧の上昇"],
    answers: [4],
    difficulty: 1,
    explanation: "副交感神経（迷走神経）の心臓への作用: 心拍数低下（陰性変時作用）、房室伝導遅延。交感神経は心拍数増加・収縮力増強・末梢血管収縮・気管支拡張。副交感神経は気管支収縮・唾液腺分泌増加・消化管蠕動促進。",
    tags: ["副交感神経", "自律神経", "心拍数", "迷走神経"]
  }
];

// カテゴリ・サブカテゴリの定義
const CATEGORIES = {
  respiratory: {
    label: "呼吸器系",
    color: "#3B82F6",
    icon: "🫁",
    subcategories: [
      "呼吸機能検査",
      "COPD・呼吸リハビリ",
      "気管支喘息",
      "肺炎・間質性肺炎",
      "酸塩基平衡",
      "人工呼吸・酸素療法",
      "神経筋疾患と呼吸",
      "排痰法"
    ]
  },
  cardiovascular: {
    label: "循環器系",
    color: "#EF4444",
    icon: "❤️",
    subcategories: [
      "心電図",
      "虚血性心疾患",
      "心不全",
      "先天性心疾患",
      "弁膜症",
      "DVT・肺塞栓",
      "動脈疾患",
      "運動負荷・METs",
      "心臓リハビリ",
      "緊急・ショック",
      "糖尿病・代謝"
    ]
  }
};
