export default function Skills() {
  return (
    <>
      <header>
        <small>AGENTIC AI</small>
        <h1>팀 일정 관리와 AI 에이전트 개발</h1>
        <p>팀 일정 관리에 AI를 활용하고, 강의 제작과 리뷰 분석을 위한 에이전트를 개발했습니다.</p>
      </header>
      <h2>AIDE · 7인 팀의 일정과 연동 관리</h2>
      <div className="flow">
        <span>업무 분담</span>
        <span>Jira에 일정 기록</span>
        <span>파트별 진행 상황 확인</span>
        <span>우선순위 조율</span>
      </div>
      <div className="grid two">
        <div>
          <h3>Jira와 Claude Code 연동</h3>
          <p>
            화면과 서버, AI 기능을 연결할 때 다른 파트의 일정 지연을 뒤늦게 알게 되곤 했습니다.
            팀장으로서 Jira에 업무별 담당자와 우선순위를 기록하고 Claude Code를 연결해 전체 일정을
            관리했습니다.
          </p>
        </div>
        <div>
          <h3>팀에서 직접 조율한 일</h3>
          <p>
            매일 아침 15분 동안 완료한 일과 다음 작업을 공유했습니다. 다른 파트의 도움이 필요한 작업을
            확인하고, 먼저 끝내야 할 일을 팀원들과 정했습니다.
          </p>
        </div>
      </div>
      <h2>AI 강사 · 검색이 필요한 슬라이드 구분</h2>
      <div className="flow">
        <span>슬라이드 분석</span>
        <span>필요할 때 웹 검색</span>
        <span>대본과 음성 생성</span>
        <span>영상 합성</span>
      </div>
      <p>
        슬라이드만으로 설명이 부족하면 Tavily 검색 도구를 호출하도록 LangGraph에 조건 분기를
        구현했습니다. 12개 처리 단계가 대본과 음성 자료를 공유하도록 데이터 구조를 정의했습니다.
      </p>
      <h2>상품 리뷰 분석 · 실행 과정 추적</h2>
      <p>
        팀과 함께 분석 결과가 검증을 통과하지 못하면 다시 처리하는 흐름을 설계했습니다. 저는 미처리
        리뷰를 조회해 결과를 저장하는 작업을 구현하고, LangSmith에서 각 리뷰의 처리 경로를 확인했습니다.
      </p>
      <h2>Codex · 웹 기능 회귀 검사</h2>
      <p>
        React 화면을 수정할 때 Codex로 브라우저 테스트를 실행해 프로젝트 필터, 상세 이동, 뒤로 가기가
        작은 화면과 큰 화면에서 모두 동작하는지 확인했습니다.
      </p>
      <div className="web">
        <a className="back" href="#trouble/aide">
          AIDE 문제 해결 기록 →
        </a>
        <a className="back" href="#aivle-minip2">
          AI 강사 상세 →
        </a>
        <a className="back" href="#aivle-minip3">
          리뷰 분석 상세 →
        </a>
      </div>
    </>
  )
}
