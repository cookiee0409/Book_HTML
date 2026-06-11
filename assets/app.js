(function () {
  const QUESTIONS = [
    { id: 1, text: "아이가 그림이나 장면을 보면 내용을 빨리 이해한다.", axis: "understanding", side: "V" },
    { id: 2, text: "아이가 실제로 만져보거나 해보면 오래 기억한다.", axis: "understanding", side: "V" },
    { id: 3, text: "아이가 말로 차근차근 설명해주면 잘 따라온다.", axis: "understanding", side: "L" },
    { id: 4, text: "아이가 이야기를 듣고 내용을 이해하는 편이다.", axis: "understanding", side: "L" },
    { id: 5, text: "아이가 궁금한 것이 생기면 스스로 찾아보려 한다.", axis: "motivation", side: "C" },
    { id: 6, text: "아이가 새로운 주제나 낯선 이야기에 관심을 보인다.", axis: "motivation", side: "C" },
    { id: 7, text: "아이가 칭찬을 받거나 목표가 있을 때 열심히 한다.", axis: "motivation", side: "A" },
    { id: 8, text: "아이가 완료 표시, 스티커, 보상 같은 것에 동기부여된다.", axis: "motivation", side: "A" },
    { id: 9, text: "아이가 스스로 고르게 해주면 더 오래 집중한다.", axis: "execution", side: "F" },
    { id: 10, text: "아이가 자기 방식대로 해볼 때 즐거워한다.", axis: "execution", side: "F" },
    { id: 11, text: "아이가 정해진 순서가 있을 때 안정적으로 따라온다.", axis: "execution", side: "S" },
    { id: 12, text: "아이가 반복되는 루틴이 있으면 공부나 독서를 쉽게 시작한다.", axis: "execution", side: "S" }
  ];

  const ANSWER_SCALE = [
    { value: 1, label: "전혀 아니에요" },
    { value: 2, label: "조금 아니에요" },
    { value: 3, label: "보통이에요" },
    { value: 4, label: "조금 그래요" },
    { value: 5, label: "매우 그래요" }
  ];

  const SIDE_LABELS = {
    V: "그림·경험형",
    L: "말·개념형",
    C: "호기심형",
    A: "성취형",
    F: "자율탐색형",
    S: "루틴안정형"
  };

  const AXIS_CONFIG = {
    understanding: { left: "V", right: "L", tieWinner: "V", label: "이해 방식" },
    motivation: { left: "C", right: "A", tieWinner: "C", label: "동기 방식" },
    execution: { left: "F", right: "S", tieWinner: "S", label: "실행 방식" }
  };

  const RESULT_TYPES = {
    VCF: {
      code: "VCF",
      title: "호기심 그림탐험가",
      summary: "그림과 장면으로 빠르게 이해하고, 궁금한 것을 스스로 탐색할 때 독서 몰입이 잘 생기는 아이예요.",
      traits: ["그림·경험형", "호기심형", "자율탐색형"],
      description:
        "그림, 장면, 실제 경험을 통해 빠르게 이해하고, 궁금한 것이 생기면 스스로 파고드는 아이입니다. 정해진 순서보다 자유롭게 고르고 탐색할 때 독서 몰입이 잘 생깁니다.",
      bookTypes: ["그림이 풍부한 지식책", "자연·과학 관찰책", "상상력을 자극하는 그림책", "만들기나 실험으로 확장 가능한 책"],
      parentGuides: [
        "책을 처음부터 끝까지 읽히기보다, 아이가 관심을 보이는 장면에서 대화를 시작해보세요.",
        "“이 장면에서 뭐가 제일 궁금해?” 같은 질문이 잘 맞습니다."
      ],
      questions: ["이 장면에서 제일 궁금한 건 뭐야?", "네가 직접 다음에 보고 싶은 책을 골라볼래?", "이걸 실제로 해본다면 어떻게 해보고 싶어?"]
    },
    VCS: {
      code: "VCS",
      title: "차분한 관찰수집가",
      summary: "그림과 실제 장면에 호기심이 많고, 익숙한 순서가 있을 때 더 안정적으로 읽는 아이예요.",
      traits: ["그림·경험형", "호기심형", "루틴안정형"],
      description:
        "그림이나 실제 장면을 통해 잘 이해하고 호기심도 많지만, 완전히 자유로운 방식보다는 익숙한 순서와 반복이 있을 때 안정적으로 배웁니다.",
      bookTypes: ["반복 구조 그림책", "시리즈형 자연·과학책", "매일 한 권씩 읽기 좋은 짧은 책", "그림 중심 생활습관 책"],
      parentGuides: ["같은 형식의 책을 반복해서 읽으며 안정감을 주는 방식이 좋습니다.", "시리즈 책이나 매일 같은 시간에 읽는 루틴이 잘 맞습니다."],
      questions: ["오늘도 어제처럼 한 장면만 자세히 살펴볼까?", "이 시리즈에서 다음 권은 뭐가 궁금해?", "지난번 책이랑 어떤 점이 비슷해?"]
    },
    VAF: {
      code: "VAF",
      title: "미션 놀이챌린저",
      summary: "눈에 보이는 활동과 짧은 미션, 선택권이 함께 있을 때 즐겁게 따라오는 아이예요.",
      traits: ["그림·경험형", "성취형", "자율탐색형"],
      description:
        "그림, 활동, 만들기처럼 눈에 보이고 손으로 해볼 수 있는 공부에 강합니다. 칭찬과 완성감에 잘 반응하지만, 너무 정해진 방식보다 놀이처럼 선택권이 있을 때 더 좋아합니다.",
      bookTypes: ["스티커북", "미션형 워크북", "숨은그림찾기", "만들기·활동형 독서책", "수학 놀이책"],
      parentGuides: ["“오늘의 미션”처럼 짧고 재미있는 목표를 주면 좋습니다.", "아이가 직접 미션을 고르게 하면 참여도가 올라갑니다."],
      questions: ["오늘은 네가 미션 하나를 골라볼래?", "이걸 다 완성하면 어떤 기분일까?", "다음 미션은 어떤 걸 해보고 싶어?"]
    },
    VAS: {
      code: "VAS",
      title: "차근차근 완성가",
      summary: "시각 자료와 작은 목표, 완료 경험이 있을 때 독서와 학습을 안정적으로 이어가는 아이예요.",
      traits: ["그림·경험형", "성취형", "루틴안정형"],
      description:
        "그림이나 예시가 있을 때 이해가 빠르고, 목표가 분명할 때 집중이 좋아집니다. 정해진 순서, 체크리스트, 작은 성공 경험이 독서와 학습 지속에 도움이 됩니다.",
      bookTypes: ["단계형 학습책", "하루 한 장 워크북", "수학·한글 기초 교재", "시각 자료가 많은 개념책", "성취 표시가 있는 책"],
      parentGuides: ["짧은 목표를 정하고 완료 경험을 자주 만들어주세요.", "아이가 해낸 부분을 구체적으로 칭찬하는 것이 좋습니다."],
      questions: ["오늘은 여기까지 해볼까?", "다 했네! 어떤 부분이 제일 쉬웠어?", "내일은 어디부터 이어서 해볼까?"]
    },
    LCF: {
      code: "LCF",
      title: "질문 많은 이야기탐구가",
      summary: "이야기와 설명을 바탕으로 스스로 질문을 만들고 깊게 생각할 때 몰입하는 아이예요.",
      traits: ["말·개념형", "호기심형", "자율탐색형"],
      description:
        "말, 이야기, 설명을 통해 내용을 잘 받아들이고, 스스로 질문을 만들며 깊게 생각하는 아이입니다. 정답보다 “왜 그럴까?”를 탐색하는 과정에서 몰입합니다.",
      bookTypes: ["이야기 중심 지식책", "철학 그림책", "질문형 과학책", "역사·인물 이야기", "토론거리 있는 책"],
      parentGuides: ["책을 읽은 뒤 정답을 확인하기보다 아이의 생각을 먼저 들어주세요.", "“너라면 어떻게 했을까?” 같은 열린 질문이 잘 맞습니다."],
      questions: ["너라면 어떻게 했을 것 같아?", "왜 이런 일이 생겼다고 생각해?", "이 이야기의 다른 결말을 만든다면 어떻게 될까?"]
    },
    LCS: {
      code: "LCS",
      title: "깊이 듣는 설명이해가",
      summary: "차분한 설명과 반복, 충분히 생각할 시간이 있을 때 이해가 깊어지는 아이예요.",
      traits: ["말·개념형", "호기심형", "루틴안정형"],
      description:
        "설명과 이야기로 이해하는 힘이 있고, 궁금한 것도 많지만 차분한 안내와 반복이 있을 때 더 안정적으로 배웁니다. 생각할 시간을 충분히 주면 깊이 이해하는 아이입니다.",
      bookTypes: ["쉬운 설명형 지식책", "Q&A 형식 책", "개념을 차근차근 풀어주는 책", "반복 독서하기 좋은 이야기책"],
      parentGuides: ["아이가 바로 답하지 않아도 기다려주는 방식이 좋습니다.", "같은 내용을 다른 말로 다시 설명하거나 연결해주는 독서가 잘 맞습니다."],
      questions: ["천천히 생각해도 괜찮아. 어떤 뜻인 것 같아?", "이 부분을 다시 말로 설명해볼까?", "전에 읽은 책이랑 연결되는 부분이 있을까?"]
    },
    LAF: {
      code: "LAF",
      title: "말로 크는 발표성장가",
      summary: "읽고 말해보고 인정받는 과정에서 배움이 깊어지는 표현형 아이예요.",
      traits: ["말·개념형", "성취형", "자율탐색형"],
      description:
        "말로 표현하고 설명하는 과정에서 배움이 깊어지는 아이입니다. 칭찬과 인정에 동기부여가 잘 되고, 자기가 아는 것을 말하거나 보여줄 기회가 있을 때 성장합니다.",
      bookTypes: ["이야기책", "발표·말하기 활동책", "독후활동 책", "퀴즈형 지식책", "역할놀이로 확장 가능한 책"],
      parentGuides: ["아이가 책 내용을 자기 말로 소개할 기회를 주세요.", "발표, 역할놀이, 가족 앞 설명하기 같은 활동이 잘 맞습니다."],
      questions: ["이 책 내용을 엄마아빠에게 소개해줄래?", "네가 선생님이라면 어떻게 설명할래?", "이 이야기에서 제일 자랑하고 싶은 장면은 뭐야?"]
    },
    LAS: {
      code: "LAS",
      title: "개념 쌓는 루틴학습가",
      summary: "설명, 순서, 반복, 확인 과정이 있을 때 기초 학습 습관을 안정적으로 쌓는 아이예요.",
      traits: ["말·개념형", "성취형", "루틴안정형"],
      description:
        "설명을 듣고 개념을 차근차근 쌓아가는 데 강합니다. 목표, 순서, 반복, 확인 과정이 있을 때 안정적으로 공부합니다. 기초 학습 습관을 만들기 좋은 유형입니다.",
      bookTypes: ["개념 설명책", "한글·수학 단계형 교재", "읽기 독립 준비 책", "문해력 기초 책", "하루 루틴형 학습책"],
      parentGuides: ["같은 시간, 같은 분량, 같은 방식의 짧은 독서 루틴이 잘 맞습니다.", "배운 내용을 한 문장으로 정리하게 하면 도움이 됩니다."],
      questions: ["오늘 배운 걸 한 문장으로 말해볼까?", "어제 한 것과 오늘 한 것이 어떻게 이어질까?", "내일도 같은 시간에 이어서 해볼까?"]
    }
  };

  const BOOKS = [
    {
      slug: "sample-picture-adventure",
      title: "그림 탐험 그림책 샘플",
      author: "운영자 큐레이션",
      publisher: "리뷰 준비중",
      ageRange: "5~8세",
      oneLineReview: "장면을 보며 질문을 만들고, 책 밖 활동으로 확장하기 좋은 그림책 유형입니다.",
      reviewAngle: "인스타 릴스에서는 '그림을 오래 보는 아이에게 왜 잘 맞는지'를 중심으로 소개하기 좋습니다.",
      readingKeywords: ["그림 몰입", "상상 대화", "관찰", "자유 탐색"],
      fits: [
        { code: "VCF", level: "primary", reason: "그림과 장면을 먼저 보고, 궁금한 것을 스스로 따라가는 아이에게 가장 잘 맞습니다." },
        { code: "VCS", level: "good", reason: "반복해서 장면을 관찰하거나 같은 책을 다시 보는 아이에게도 안정적으로 맞습니다." },
        { code: "LAS", level: "caution", reason: "명확한 순서, 개념 설명, 학습 목표를 기대하는 아이에게는 활동 안내를 덧붙이는 편이 좋습니다." }
      ],
      cautionFor: ["글밥이 충분한 설명형 책을 선호하는 아이", "단계형 미션이나 완료 표시가 있어야 집중하는 아이"],
      parentQuestions: ["이 장면에서 제일 먼저 눈에 들어온 건 뭐야?", "다음 장면에는 어떤 일이 생길 것 같아?", "이걸 직접 해본다면 뭐부터 해보고 싶어?"],
      readingTips: ["처음부터 끝까지 읽히기보다 아이가 오래 보는 장면에서 멈춰 대화하세요.", "릴스에서는 실제 책 장면을 넘기며 질문 포인트를 2~3개만 보여주세요."],
      purchaseLinks: [],
      webResearch: {
        status: "not_started",
        searchQueries: ["책 제목 알라딘 리뷰", "책 제목 YES24 독자 리뷰", "책 제목 네이버 블로그 책육아"],
        positiveThemes: [],
        concernThemes: [],
        signals: []
      }
    },
    {
      slug: "sample-routine-learning",
      title: "루틴 학습 그림책 샘플",
      author: "운영자 큐레이션",
      publisher: "리뷰 준비중",
      ageRange: "6~9세",
      oneLineReview: "반복 구조와 작은 성공 경험을 통해 매일 읽기 루틴으로 연결하기 좋은 책 유형입니다.",
      reviewAngle: "릴스에서는 '책을 싫어하는 아이도 시작하기 쉬운 이유'를 짧은 루틴 관점으로 보여주기 좋습니다.",
      readingKeywords: ["반복 구조", "작은 목표", "완료감", "습관"],
      fits: [
        { code: "VAS", level: "primary", reason: "시각 자료와 작은 목표, 완료 경험이 있을 때 안정적으로 따라오는 아이에게 잘 맞습니다." },
        { code: "LAS", level: "primary", reason: "설명, 순서, 반복을 통해 기초 학습 습관을 쌓는 아이에게 잘 맞습니다." },
        { code: "LCF", level: "caution", reason: "자유로운 질문과 열린 결말을 좋아하는 아이에게는 다소 정해진 느낌이 날 수 있습니다." }
      ],
      cautionFor: ["정답보다 상상과 질문을 길게 이어가고 싶은 아이", "스스로 책을 고르는 자유가 중요한 아이"],
      parentQuestions: ["오늘은 어디까지 해볼까?", "다 하고 나니 어떤 부분이 제일 쉬웠어?", "내일도 같은 시간에 이어서 해볼까?"],
      readingTips: ["한 번에 많이 읽히기보다 같은 시간에 짧게 반복하세요.", "완료한 부분을 구체적으로 말해주면 다음 독서 시작이 쉬워집니다."],
      purchaseLinks: [],
      webResearch: {
        status: "not_started",
        searchQueries: ["책 제목 반복 구조 그림책 후기", "책 제목 유아 학습 그림책 리뷰", "책 제목 부모 후기"],
        positiveThemes: [],
        concernThemes: [],
        signals: []
      }
    }
  ];

  const FIT_LEVEL_LABELS = {
    primary: "강력 추천",
    good: "추천",
    caution: "주의"
  };

  const RESEARCH_STATUS_LABELS = {
    not_started: "웹 평가 수집 전",
    collecting: "웹 평가 수집 중",
    reviewed: "웹 평가 검토 완료"
  };

  const app = document.getElementById("app");
  const page = document.body.dataset.page;
  const answers = {};

  function h(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function list(items) {
    return items.map((item) => `<li>${h(item)}</li>`).join("");
  }

  function tags(items, className = "") {
    return items.map((item) => `<span class="tag ${className}">${h(item)}</span>`).join("");
  }

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function relativeUrl(file, params) {
    const query = new URLSearchParams(params).toString();
    return query ? `${file}?${query}` : file;
  }

  function calculateResult(currentAnswers) {
    const axes = Object.keys(AXIS_CONFIG).map((axis) => {
      const config = AXIS_CONFIG[axis];
      const axisQuestions = QUESTIONS.filter((question) => question.axis === axis);
      const leftScore = axisQuestions
        .filter((question) => question.side === config.left)
        .reduce((sum, question) => sum + (currentAnswers[question.id] || 0), 0);
      const rightScore = axisQuestions
        .filter((question) => question.side === config.right)
        .reduce((sum, question) => sum + (currentAnswers[question.id] || 0), 0);
      const isTie = leftScore === rightScore;
      const selected = isTie ? config.tieWinner : leftScore > rightScore ? config.left : config.right;

      return {
        axis,
        selected,
        left: config.left,
        right: config.right,
        leftScore,
        rightScore,
        isTie,
        label: config.label
      };
    });

    return {
      code: axes.map((axis) => axis.selected).join(""),
      axes,
      hasTie: axes.some((axis) => axis.isTie)
    };
  }

  function parseResultFromParams() {
    const params = getParams();
    const code = params.get("code");

    if (!code || !/^[VL][CA][FS]$/.test(code)) {
      return null;
    }

    try {
      const saved = JSON.parse(sessionStorage.getItem("readingStyleLastResult") || "null");
      if (saved && saved.code === code && Array.isArray(saved.axes)) {
        return saved;
      }
    } catch (error) {
      sessionStorage.removeItem("readingStyleLastResult");
    }

    const selected = code.split("");
    const tieAxes = new Set((params.get("ties") || "").split(",").filter(Boolean));
    const axes = Object.keys(AXIS_CONFIG).map((axis, index) => {
      const config = AXIS_CONFIG[axis];
      return {
        axis,
        selected: selected[index],
        left: config.left,
        right: config.right,
        leftScore: 0,
        rightScore: 0,
        isTie: tieAxes.has(axis),
        label: config.label
      };
    });

    return {
      code,
      axes,
      hasTie: axes.some((axis) => axis.isTie)
    };
  }

  function matchingBooks(code) {
    return BOOKS.filter((book) => book.fits.some((fit) => fit.code === code && fit.level !== "caution"));
  }

  function renderHome() {
    app.innerHTML = `
      <main class="page">
        <section class="hero">
          <div>
            <p class="eyebrow">부모 관찰 기반 성향 체크</p>
            <h1>우리아이<br>독서 성향은?</h1>
            <p class="lead">12문항으로 알아보는 우리 아이에게 잘 맞는 책과 독서 방식</p>
            <div class="copy hero-copy">
              <p>아이마다 책을 좋아하는 방식은 다릅니다.</p>
              <p>어떤 아이는 그림과 장면에 몰입하고, 어떤 아이는 이야기와 설명을 통해 이해합니다. 궁금증으로 책을 읽는 아이도 있고, 작은 목표와 성취감이 있을 때 더 잘 따라오는 아이도 있습니다.</p>
            </div>
            <div class="actions">
              <a class="btn primary" href="test.html">검사 시작하기</a>
              <span class="muted">약 1분 소요 / 부모 관찰 기반 / 성향 참고용</span>
            </div>
          </div>
          <figure class="hero-media" aria-label="부모와 아이가 책을 읽는 장면">
            <img src="assets/hero-reading.png" alt="부모와 아이가 책을 함께 읽는 따뜻한 일러스트">
          </figure>
        </section>

        <section class="section grid three" aria-label="검사 축">
          ${[
            ["이해 방식", "그림·경험형과 말·개념형 중 어느 쪽에 가까운지 살펴봅니다."],
            ["동기 방식", "호기심형과 성취형 중 어떤 순간에 더 움직이는지 확인합니다."],
            ["실행 방식", "자율탐색형과 루틴안정형 중 아이에게 편안한 독서 방식을 찾습니다."]
          ]
            .map(
              ([title, body]) => `
                <article class="card">
                  <h2>${h(title)}</h2>
                  <p class="copy">${h(body)}</p>
                </article>`
            )
            .join("")}
        </section>

        <section class="section flat">
          <p class="section-label">인스타 책 리뷰 운영</p>
          <h2>릴스에서 소개할 책을 성향별로 정리해요</h2>
          <p class="copy">책 후보마다 잘 맞는 아이 유형, 읽어줄 때 질문, 웹 평가 리서치 상태를 기록할 수 있습니다.</p>
          <div class="actions">
            <a class="btn light" href="books.html">책 리뷰 후보 보기</a>
          </div>
        </section>

        <section class="section">
          <h2>인스타에서 보고 오셨나요?</h2>
          <p class="copy">릴스나 게시물에서 본 책 추천이 우리 아이에게도 맞는지 궁금하다면 먼저 아이의 독서 성향을 확인해보세요.</p>
          <div class="actions">
            <a class="btn" href="test.html">검사하고 맞는 책 유형 보기</a>
          </div>
        </section>

        <footer class="section muted">
          이 검사는 부모 관찰을 바탕으로 아이의 독서 성향을 가볍게 이해하기 위한 참고용 콘텐츠입니다. 의학적·심리학적 진단이나 학습 능력 평가가 아닙니다.
        </footer>
      </main>
    `;
  }

  function renderTest() {
    app.innerHTML = `
      <main class="page narrow">
        <header class="topbar">
          <div class="topbar-inner">
            <a class="link" href="index.html">우리아이 독서 성향은?</a>
            <div class="progress-info">
              <div>
                <h1>12문항 체크</h1>
                <p class="muted" id="answeredText">0 / ${QUESTIONS.length}문항 완료</p>
              </div>
              <span class="progress-pill" id="progressText">0%</span>
            </div>
            <div class="progress-track" aria-hidden="true">
              <div class="progress-bar" id="progressBar"></div>
            </div>
          </div>
        </header>

        <section class="question-list stack">
          ${QUESTIONS.map(
            (question) => `
              <article class="card question-card" id="question-${question.id}">
                <div class="question-head">
                  <span class="question-number">${question.id}</span>
                  <h2>${h(question.text)}</h2>
                </div>
                <div class="answer-grid" role="group" aria-label="${h(question.id)}번 문항 답변">
                  ${ANSWER_SCALE.map(
                    (answer) => `
                      <button class="answer" type="button" data-question="${question.id}" data-value="${answer.value}" aria-pressed="false">
                        <strong>${answer.value}</strong>
                        <span>${h(answer.label)}</span>
                      </button>`
                  ).join("")}
                </div>
              </article>`
          ).join("")}
        </section>

        <section class="card submit-panel">
          <p class="notice" id="submitNotice">아직 답하지 않은 문항이 있어요. 모든 문항에 답하면 결과를 볼 수 있습니다.</p>
          <button class="btn primary full" id="submitButton" type="button">결과 보기</button>
        </section>

        <p class="muted section">이 검사는 부모 관찰을 바탕으로 아이의 독서 성향을 가볍게 이해하기 위한 참고용 콘텐츠입니다. 의학적·심리학적 진단이나 학습 능력 평가가 아닙니다.</p>
      </main>
    `;

    document.querySelectorAll(".answer").forEach((button) => {
      button.addEventListener("click", () => {
        const questionId = Number(button.dataset.question);
        const value = Number(button.dataset.value);
        answers[questionId] = value;
        updateQuestion(questionId);
        updateProgress();
      });
    });

    document.getElementById("submitButton").addEventListener("click", submitTest);
    updateProgress();
  }

  function updateQuestion(questionId) {
    document.querySelectorAll(`[data-question="${questionId}"]`).forEach((button) => {
      const selected = Number(button.dataset.value) === answers[questionId];
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function updateProgress() {
    const answeredCount = Object.keys(answers).length;
    const progress = Math.round((answeredCount / QUESTIONS.length) * 100);
    document.getElementById("answeredText").textContent = `${answeredCount} / ${QUESTIONS.length}문항 완료`;
    document.getElementById("progressText").textContent = `${progress}%`;
    document.getElementById("progressBar").style.width = `${progress}%`;
    document.getElementById("submitNotice").hidden = answeredCount === QUESTIONS.length;
  }

  function submitTest() {
    const missingQuestion = QUESTIONS.find((question) => !answers[question.id]);
    if (missingQuestion) {
      document.getElementById(`question-${missingQuestion.id}`).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const result = calculateResult(answers);
    const ties = result.axes.filter((axis) => axis.isTie).map((axis) => axis.axis).join(",");
    sessionStorage.setItem("readingStyleLastResult", JSON.stringify(result));
    window.location.href = relativeUrl("result.html", { code: result.code, ties });
  }

  function renderResult() {
    const calculation = parseResultFromParams();

    if (!calculation) {
      app.innerHTML = `
        <main class="page narrow">
          <section class="card">
            <h1 class="title-xl">결과를 찾을 수 없어요</h1>
            <p class="copy">검사를 완료하면 아이의 독서 성향 결과가 이곳에 표시됩니다.</p>
            <div class="actions">
              <a class="btn primary" href="test.html">검사 시작하기</a>
            </div>
          </section>
        </main>
      `;
      return;
    }

    const result = RESULT_TYPES[calculation.code];
    const recommendedBooks = matchingBooks(calculation.code);
    document.title = `${result.title} | 우리아이 독서 성향은?`;

    app.innerHTML = `
      <main class="page narrow">
        ${renderResultCard(calculation, result)}
        ${renderShareBox(result)}
        <div class="actions">
          <a class="btn primary" href="test.html">다시 검사하기</a>
          <a class="btn light" href="index.html">홈으로 돌아가기</a>
        </div>
        <footer class="section muted">
          이 결과는 부모 관찰을 바탕으로 아이의 독서 성향을 가볍게 이해하기 위한 참고용 콘텐츠입니다. 아이의 실제 반응은 상황과 성장 과정에 따라 달라질 수 있습니다.
        </footer>
      </main>
    `;

    const shareStatus = document.getElementById("shareStatus");
    document.getElementById("copyShareText").addEventListener("click", async () => {
      await copyText(makeShareText(result));
      shareStatus.textContent = "공유 문구를 복사했어요.";
    });
    document.getElementById("shareResult").addEventListener("click", async () => {
      const shareText = makeShareText(result);
      if (navigator.share) {
        try {
          await navigator.share({ title: "우리아이 독서 성향은?", text: shareText, url: window.location.href });
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }
      await copyText(`${shareText}\n${window.location.href}`);
      shareStatus.textContent = "공유 문구와 URL을 복사했어요.";
    });

    if (recommendedBooks.length) {
      document.getElementById("recommendedBooks").innerHTML = recommendedBooks.map(renderSmallBook).join("");
    }
  }

  function renderResultCard(calculation, result) {
    return `
      <article class="card result-shell">
        <div class="result-cover">
          <div class="result-card">
            <div class="result-card-top">
              <p class="section-label">Reading Style Card</p>
              <p class="muted">우리아이 독서 성향은?</p>
            </div>
            <div class="result-card-body">
              <div class="result-title-row">
                <div>
                  <p class="section-label" style="color: var(--mint)">우리 아이 유형</p>
                  <h1>${h(result.title)}</h1>
                </div>
                <span class="result-code">${h(result.code)}</span>
              </div>
              <p class="copy" style="color: rgba(255,255,255,0.84)">${h(result.summary)}</p>
              <div class="tag-list">${tags(result.traits)}</div>
            </div>
          </div>
        </div>

        <div class="result-details stack">
          ${
            calculation.hasTie
              ? `<div class="notice">일부 축에서는 혼합 성향이 함께 보입니다. 결과 유형은 요청서 기준에 따라 동점 축을 보정해 표시했어요.</div>`
              : ""
          }

          <section>
            <h2>3개 축 결과</h2>
            <div class="stack" style="margin-top: 14px">
              ${calculation.axes.map(renderAxis).join("")}
            </div>
          </section>

          <section>
            <h2>아이 성향 설명</h2>
            <p class="copy">${h(result.description)}</p>
          </section>

          <section>
            <h2>잘 맞는 책</h2>
            <div class="tag-list" style="margin-top: 12px">${tags(result.bookTypes)}</div>
          </section>

          <section>
            <h2>부모 독서 가이드</h2>
            <ul class="list">${list(result.parentGuides)}</ul>
          </section>

          <section>
            <h2>아이에게 던질 질문</h2>
            <div class="stack" style="margin-top: 12px">
              ${result.questions.map((question) => `<p class="question-chip">${h(question)}</p>`).join("")}
            </div>
          </section>

          <section class="card" style="background: var(--ink); color: white">
            <h2>추천 책</h2>
            <div id="recommendedBooks" class="stack" style="margin-top: 14px">
              <p class="copy" style="color: rgba(255,255,255,0.75)">이 유형에 맞는 추천 도서는 곧 업데이트됩니다. 추천 도서 데이터가 연결되면 이곳에 책이 표시됩니다.</p>
            </div>
          </section>
        </div>
      </article>
    `;
  }

  function renderAxis(axis) {
    return `
      <div>
        <div class="progress-info" style="margin: 0 0 8px">
          <p class="section-label" style="margin: 0">${h(axis.label)}</p>
          <p class="muted" style="margin: 0">${h(axis.left)} / ${h(axis.right)}</p>
        </div>
        <div class="axis-grid">
          ${[axis.left, axis.right]
            .map((side) => {
              const selected = axis.selected === side;
              const score = side === axis.left ? axis.leftScore : axis.rightScore;
              return `
                <div class="axis-option ${selected ? "selected" : ""}">
                  <div class="progress-info" style="margin: 0; align-items: flex-start">
                    <p class="section-label" style="margin: 0">${h(side)}</p>
                    ${selected ? `<span class="tag" style="min-height: 24px; padding: 4px 9px">선택됨</span>` : ""}
                  </div>
                  <p style="margin: 14px 0 0; font-weight: 950">${h(SIDE_LABELS[side])}</p>
                  ${score > 0 ? `<p class="muted" style="${selected ? "color: rgba(255,255,255,0.7)" : ""}">${score}점</p>` : ""}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderShareBox(result) {
    return `
      <section class="card section">
        <h2>인스타 공유 문구</h2>
        <p class="share-text">${h(makeShareText(result))}</p>
        <div class="actions">
          <button class="btn primary" id="copyShareText" type="button">결과 텍스트 복사</button>
          <button class="btn" id="shareResult" type="button">URL 공유하기</button>
        </div>
        <p class="muted" id="shareStatus"></p>
      </section>
    `;
  }

  function makeShareText(result) {
    return `우리 아이는 '${result.title}' 유형이래요. ${result.summary} 우리아이 독서 성향 검사 해보기`;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  function renderSmallBook(book) {
    return `
      <a class="card book-link" href="${relativeUrl("book.html", { slug: book.slug })}" style="background: rgba(255,255,255,0.1); color: white">
        <p class="section-label" style="color: var(--mint)">책 리뷰 후보</p>
        <h3 style="margin: 6px 0 0; font-size: 20px">${h(book.title)}</h3>
        <p class="copy" style="color: rgba(255,255,255,0.75)">${h(book.oneLineReview)}</p>
      </a>
    `;
  }

  function renderBooks() {
    app.innerHTML = `
      <main class="page">
        <a class="link" href="index.html">홈으로 돌아가기</a>
        <header class="section">
          <p class="eyebrow">인스타 책 리뷰 운영</p>
          <h1 class="title-xl">책 리뷰 후보</h1>
          <p class="lead">릴스에서 소개할 책을 아이 독서 성향과 연결해 정리하는 공간입니다. 웹 평가 신호를 모아두면 리뷰의 근거와 CTA를 더 쉽게 만들 수 있습니다.</p>
        </header>
        <section class="section grid two">
          ${BOOKS.map(renderBookCard).join("")}
        </section>
      </main>
    `;
  }

  function renderBookCard(book) {
    const primaryFits = book.fits.filter((fit) => fit.level === "primary");
    return `
      <a class="card book-link" href="${relativeUrl("book.html", { slug: book.slug })}">
        <div class="tag-list">
          ${primaryFits.map((fit) => `<span class="tag dark">${h(RESULT_TYPES[fit.code].title)}</span>`).join("")}
        </div>
        <h2 style="margin-top: 18px">${h(book.title)}</h2>
        <p class="muted">${h(book.author)} · ${h(book.publisher)} · ${h(book.ageRange)}</p>
        <p class="copy">${h(book.oneLineReview)}</p>
        <div class="tag-list">${tags(book.readingKeywords)}</div>
        <p class="link" style="margin-top: 18px">상세 보기</p>
      </a>
    `;
  }

  function renderBookDetail() {
    const slug = getParams().get("slug");
    const book = BOOKS.find((item) => item.slug === slug);

    if (!book) {
      app.innerHTML = `
        <main class="page narrow">
          <section class="card">
            <h1 class="title-xl">책을 찾을 수 없어요</h1>
            <p class="copy">책 리뷰 후보 목록에서 다시 선택해주세요.</p>
            <div class="actions">
              <a class="btn primary" href="books.html">책 후보 보기</a>
            </div>
          </section>
        </main>
      `;
      return;
    }

    document.title = `${book.title} | 우리아이 독서 성향은?`;
    const primaryFits = book.fits.filter((fit) => fit.level === "primary");

    app.innerHTML = `
      <main class="page">
        <a class="link" href="books.html">책 후보로 돌아가기</a>

        <section class="card book-hero section">
          <div class="book-cover">
            <div class="book-placeholder">
              <div>
                <p class="section-label" style="color: var(--mint)">Book Review</p>
                <h1 style="margin: 14px 0 0; font-size: 34px; line-height: 1.18">${h(book.title)}</h1>
                <p class="muted" style="color: rgba(255,255,255,0.7)">${h(book.publisher)}</p>
              </div>
            </div>
          </div>
          <div class="book-main">
            <p class="eyebrow">인스타 책 리뷰 후보</p>
            <h1 class="title-xl">${h(book.title)}</h1>
            <p class="muted">${h(book.author)} · ${h(book.publisher)} · ${h(book.ageRange)}</p>
            <p class="lead">${h(book.oneLineReview)}</p>
            <p class="copy">${h(book.reviewAngle)}</p>
            <div class="tag-list">${tags(book.readingKeywords)}</div>
            ${
              primaryFits.length
                ? `<section class="card" style="margin-top: 24px; background: var(--ink); color: white">
                    <p class="section-label" style="color: var(--mint)">가장 잘 맞는 아이 유형</p>
                    <div class="stack">
                      ${primaryFits
                        .map(
                          (fit) => `
                            <div>
                              <h2 style="font-size: 20px">${h(RESULT_TYPES[fit.code].title)}</h2>
                              <p class="copy" style="color: rgba(255,255,255,0.75)">${h(fit.reason)}</p>
                            </div>`
                        )
                        .join("")}
                    </div>
                  </section>`
                : ""
            }
          </div>
        </section>

        <section class="section grid two">
          <article class="card">
            <h2>성향 매칭</h2>
            <div class="stack" style="margin-top: 16px">
              ${book.fits.map(renderFit).join("")}
            </div>
          </article>

          <article class="card">
            <h2>읽어줄 때 포인트</h2>
            <section style="margin-top: 18px">
              <p class="section-label">아이에게 던질 질문</p>
              <div class="stack">${book.parentQuestions.map((question) => `<p class="question-chip">${h(question)}</p>`).join("")}</div>
            </section>
            <section style="margin-top: 24px">
              <p class="section-label">운영자 리뷰 팁</p>
              <ul class="list">${list(book.readingTips)}</ul>
            </section>
            ${
              book.cautionFor.length
                ? `<section style="margin-top: 24px">
                    <p class="section-label">잘 안 맞을 수 있는 경우</p>
                    <ul class="list">${list(book.cautionFor)}</ul>
                  </section>`
                : ""
            }
          </article>
        </section>

        <section class="card section">
          <div class="progress-info" style="align-items: flex-start; margin: 0">
            <div>
              <p class="section-label">웹 평가 리서치</p>
              <h2>${h(RESEARCH_STATUS_LABELS[book.webResearch.status])}</h2>
            </div>
            ${book.webResearch.lastUpdated ? `<span class="tag">${h(book.webResearch.lastUpdated)}</span>` : ""}
          </div>
          <div class="grid two" style="margin-top: 20px">
            <div class="flat">
              <p class="section-label">수집할 검색어</p>
              <ul class="list">${list(book.webResearch.searchQueries)}</ul>
            </div>
            <div class="flat">
              <p class="section-label">반복 신호 요약</p>
              ${
                book.webResearch.positiveThemes.length || book.webResearch.concernThemes.length
                  ? `<div class="copy">
                      ${book.webResearch.positiveThemes.length ? `<p>긍정: ${h(book.webResearch.positiveThemes.join(", "))}</p>` : ""}
                      ${book.webResearch.concernThemes.length ? `<p>주의: ${h(book.webResearch.concernThemes.join(", "))}</p>` : ""}
                    </div>`
                  : `<p class="copy">아직 웹 평가가 수집되지 않았습니다. 서점 리뷰, 블로그 후기, 커뮤니티 반응을 요약하면 이곳에 표시됩니다.</p>`
              }
            </div>
          </div>
        </section>
      </main>
    `;
  }

  function renderFit(fit) {
    const result = RESULT_TYPES[fit.code];
    const isCaution = fit.level === "caution";
    return `
      <div class="flat" style="background: ${isCaution ? "rgba(242, 138, 120, 0.12)" : "rgba(191, 234, 217, 0.35)"}">
        <div class="tag-list">
          <span class="tag">${h(fit.code)}</span>
          <span class="tag ${isCaution ? "warn" : "dark"}">${h(FIT_LEVEL_LABELS[fit.level])}</span>
        </div>
        <h3 style="margin: 12px 0 0; font-size: 19px">${h(result.title)}</h3>
        <p class="copy">${h(fit.reason)}</p>
      </div>
    `;
  }

  if (page === "home") renderHome();
  if (page === "test") renderTest();
  if (page === "result") renderResult();
  if (page === "books") renderBooks();
  if (page === "book") renderBookDetail();
})();
