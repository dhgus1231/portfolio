import projects from './projects.json'
import { profile } from '../src/data/profile'
export function Profile() {
  return (
    <>
      <div className="hero">
        <div className="intro">
          <img alt="권오현" src={import.meta.env.BASE_URL + 'images/profile.jpg'} />
          <div>
            <small>SOFTWARE DEVELOPER</small>
            <h1>권오현</h1>
            <b>AI · Backend · Data</b>
          </div>
          <p>고객과 요구사항을 조율하고, AI 상담과 실내 측위 시스템을 설계해 납품했습니다.</p>
        </div>
        <div className="contact">
          <h3>프로필</h3>
          <dl>
            <div>
              <dt>전화</dt>
              <dd>
                <a href={'tel:' + profile.phone}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>이메일</dt>
              <dd>
                <a href={'mailto:' + profile.email}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>링크</dt>
              <dd>
                <a href={profile.github}>GitHub ↗</a>{' '}
                <a href="#projects">프로젝트 →</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <h2>핵심 역량</h2>
      <div className="grid four">
        <div>
          <h3>고객 요구사항 분석</h3>
          <p>고객사와 요금제 안내에 필요한 조건을 정리하고, 챗봇이 어떤 항목을 묻고 어떤 상품과 할인 정보를 안내할지 설계했습니다.</p>
        </div>
        <div>
          <h3>프로젝트 관리</h3>
          <p>AI 보이스 상담 시스템과 AIDE에서 팀장을, EPTS에서 백엔드 팀장을 맡아 업무 분담과 개발 일정, 작업 우선순위를 조율했습니다.</p>
        </div>
        <div>
          <h3>Agentic AI</h3>
          <p>강의 제작에 필요한 검색 조건을 설계하고, 상품 리뷰 분석 과정과 결과를 추적했습니다.</p>
        </div>
        <div>
          <h3>시스템 개발</h3>
          <p>실시간 상담 서버를 구축하고 풋살 선수의 위치를 수집·분석하는 시스템을 개발했습니다.</p>
        </div>
      </div>
      <h2>실무 경험</h2>
      <div className="grid two experienceSummary">
        <a className="jump" href="#wiseitech">
          <b>위세아이텍 · 인턴</b>
          <p>공공데이터 품질을 검토하고 Excel 적재와 반복 업무를 자동화했습니다.</p>
        </a>
        <a className="jump" href="#uwb">
          <b>DKE Lab · 학부연구생</b>
          <p>제조 현장용 UWB 측위 시스템을 개발해 납품했습니다.</p>
        </a>
      </div>
      <h2>주요 프로젝트</h2>
      <div className="grid three">
        {['ai-voice', 'aide', 'uwb'].map((id) => {
          const project = projects.find((p) => p.id === id)
          return (
            <a key={id} className="jump" href={'#' + id}>
              <b>{project.name}</b>
              <p>{project.purpose}</p>
            </a>
          )
        })}
      </div>
      <div className="strip">
        <p>
          Claude Code · Codex / Python · Java · Spring Boot · FastAPI · LangGraph · RAG · SQL · Docker ·
          Kafka
        </p>
      </div>
    </>
  )
}
export function Career() {
  return (
    <>
      <header>
        <small>EXPERIENCE &amp; EDUCATION</small>
        <h1>경력과 교육 이력</h1>
      </header>
      <h2>실무 경험</h2>
      <dl>
        <div>
          <dt>2025.06 – 2025.12</dt>
          <dd>
            <b>위세아이텍 / DM사업부 인턴</b>
            <br />
            공공데이터 품질 진단, DB 분석과 개선 보고서 작성, Excel 적재와 반복 업무 자동화
          </dd>
        </div>
        <div>
          <dt>2024.05 – 2024.10</dt>
          <dd>
            <b>DKE Lab / 학부연구생</b>
            <br />
            제조 현장용 UWB 측위 시스템 개발, 앵커 배치 최적화와 실시간 위치 시각화
          </dd>
        </div>
        <div>
          <dt>2022.09 – 2023.02</dt>
          <dd>
            <b>LG헬로비전 / 전기차충전기사업부</b>
            <br />
            Excel 운영 데이터 정리 및 고객·협력사 전화 응대
          </dd>
        </div>
      </dl>
      <h2>학력 · 교육 · 수상</h2>
      <dl>
        <div>
          <dt>한국기술교육대학교</dt>
          <dd>컴퓨터공학부 학사 / 2020.03 – 2026.02 / 전체 3.71/4.5 · 전공 3.92/4.5</dd>
        </div>
        <div>
          <dt>KT AIVLE School</dt>
          <dd>9기 AI 개발자 과정 · 반장 및 프로젝트 팀장 / 빅프로젝트 EXCELLENCE상 (팀 수상)</dd>
        </div>
        <div>
          <dt>Amazon Web Services</dt>
          <dd>AWS Cloud Practitioner Essentials · AWS Technical Essentials 수료 (2025.02)</dd>
        </div>
        <div>
          <dt>자격 및 어학</dt>
          <dd>정보처리기사 · SQLD · TOEIC Speaking IH</dd>
        </div>
      </dl>
      <h2>기술 활용</h2>
      <div className="grid three">
        <div>
          <h3>AI 에이전트 활용</h3>
          <p>
            Claude Code와 Jira를 연동해 팀 일정을 관리하고 LangSmith로 리뷰 분석 과정을 추적했습니다.
          </p>
        </div>
        <div>
          <h3>백엔드 개발</h3>
          <p>Spring Boot로 교사 업무를 처리하고 FastAPI와 WebSocket으로 실시간 상담을 구현했습니다.</p>
        </div>
        <div>
          <h3>데이터 처리와 배포</h3>
          <p>선수 위치를 Kafka로 받아 ClickHouse에 저장하고 SQL로 경기 지표를 계산했습니다.</p>
        </div>
      </div>
    </>
  )
}
