const graphs = {
  'aivle-minip2': {
    file: 'lecture-agent-graph.png',
    alt: 'AI 강사 LangGraph. search에서 도구 호출 여부를, acc_step에서 다음 슬라이드 처리 여부를 결정합니다.',
    decision: '슬라이드에 설명이 부족할 때만 웹 검색을 호출하도록 설계했습니다.',
    reason: '강의 자료에 필요한 배경 설명이 빠질 수 있습니다. 슬라이드 자체로 설명할 수 있으면 바로 대본 작성을 준비하고, 정보가 부족할 때만 Tavily로 자료를 보강했습니다.',
    branches: [
      ['need_tools', '검색이 필요하면 tool_node에서 자료를 찾고 search로 돌아옵니다. 검색을 마치거나 건너뛰면 extract_result로 이동합니다.'],
      ['should_continue', '남은 슬라이드가 있으면 gen_page로 돌아갑니다. 모두 처리했다면 concat에서 영상 조각을 합칩니다.'],
    ],
    role: '두 조건부 분기와 Tavily 검색 도구 연결을 직접 구현했습니다. 12개 처리 단계가 슬라이드, 대본, 음성 자료를 주고받을 수 있도록 공유 상태도 설계했습니다.',
  },
  'aivle-minip3': {
    file: 'review-agent-graph.png',
    alt: '상품 리뷰 분석 LangGraph. supervisor가 신뢰도 평가, 분석, 검증 또는 종료를 선택합니다.',
    decision: '리뷰 분석에 사용한 근거가 부적합하면 다시 분석하도록 설계했습니다.',
    reason: '짧거나 내용이 빈약한 리뷰를 그대로 합산하면 전체 고객 반응을 잘못 해석할 수 있습니다. 리뷰의 신뢰도를 평가하는 단계와 분석 결과의 근거를 확인하는 단계를 구분했습니다.',
    branches: [
      ['route_next', 'supervisor가 신뢰도 평가(sincerity_weight), 분석(analyzer), 검증(critic), 종료(end) 중 다음 단계를 선택합니다.'],
      ['critic', '분석에 사용한 근거를 확인하고 supervisor로 돌아갑니다. 근거가 부적합하면 analyzer가 다시 분석합니다.'],
    ],
    role: '그래프 설계에 참여했고 개별 노드는 팀이 공동 구현했습니다. 저는 미처리 리뷰 조회부터 실행·저장까지의 배치 처리와 대시보드를 구현하고, LangSmith로 실행 경로를 확인했습니다.',
  },
}

export default function AgentGraph({ projectId }) {
  const graph = graphs[projectId]
  const src = import.meta.env.BASE_URL + 'korea-circuit/' + graph.file

  return (
    <div className="agentGraph">
      <h2>LangGraph 설계와 실행 구조</h2>
      <p className="agentDecision">{graph.decision}</p>
      <div className="agentGraphLayout">
        <div className="agentBranches">
          <h3>설계 이유</h3>
          <p>{graph.reason}</p>
          <h3>분기 이름과 다음 단계</h3>
          <dl>
            {graph.branches.map(([label, description]) => (
              <div key={label}>
                <dt><code>{label}</code></dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          <div className="agentRole">
            <h3>내가 맡은 일</h3>
            <p>{graph.role}</p>
          </div>
        </div>
        <figure>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label="원본 그래프 크게 보기">
            <img src={src} alt={graph.alt} />
          </a>
          <figcaption>
            <a href={src} target="_blank" rel="noopener noreferrer">원본 그래프 크게 보기 ↗</a>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
