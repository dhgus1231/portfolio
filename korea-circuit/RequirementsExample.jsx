import input from './requirements-example/input.md?raw'
import result from './requirements-example/result.json'

const groups = [
  ['changes', '변경 사항', (item) => [item.before, item.after]],
  ['impacts', '영향 범위', (item) => [item.area, item.detail]],
  ['questions', '고객에게 확인할 질문', (item) => [item.question, item.decision]],
  ['tasks', '작업안과 인수 기준', (item) => [item.task, item.acceptance]],
]

export default function RequirementsExample() {
  return (
    <div className="requirementsExample">
      <h2>Custom Skill · requirements-analysis</h2>
      <p>
        AI 보이스 상담의 2차 상담을 전화에서 챗봇으로 바꾼 경험을 바탕으로, 변경 범위와
        확인 질문, 개발 작업안을 정리하는 Codex 스킬을 프로젝트 종료 후 개발했습니다.
      </p>
      <details className="web">
        <summary>테스트 입력과 실제 실행 결과 보기</summary>
        <p>기존 프로젝트 기록을 바탕으로 재구성한 입력입니다. 아래 작업안은 스킬의 제안입니다.</p>
        <pre>{input.trim()}</pre>
        {groups.map(([key, title, fields]) => (
          <div key={key}>
            <h3>{title}</h3>
            <dl>
              {result[key].map((item, index) => {
                const [label, description] = fields(item)
                return (
                  <div key={index}>
                    <dt>{label}</dt>
                    <dd>
                      {description}
                      <small className="requirementEvidence">근거 {item.evidence.join(', ')}</small>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        ))}
      </details>
    </div>
  )
}
