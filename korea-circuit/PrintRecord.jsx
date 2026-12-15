export default function PrintRecord() {
  return (
    <div className="print-record">
      <div className="running">권오현 / SOFTWARE ENGINEERING PORTFOLIO</div>
      <header>
        <small>AI VOICE COUNSELING SYSTEM</small>
        <h1>전화망 연동 후 발생한 음성 인식 오류</h1>
        <p>
          상담 시스템을 전화망에 연결하자 시험 때와 다른 답변이 나왔습니다. 고객의 말이 글로 바뀌는
          단계부터 확인했습니다.
        </p>
      </header>
      <div className="grid two">
        <div>
          <h3>관측한 증상</h3>
          <p>
            16 kHz 시험 음성은 잘 인식했지만 실제 전화에서는 일부 단어가 다르게 기록됐습니다. 언어 모델은
            이 잘못된 문장을 바탕으로 답변을 만들었습니다.
          </p>
        </div>
        <div>
          <h3>원인</h3>
          <p>
            실제 통화는 8 kHz 전화망을 거치며 고주파 정보가 사라집니다. 모델이 학습한 음성과 전화로
            들어온 음성의 주파수 대역이 달랐습니다.
          </p>
        </div>
      </div>
      <h2>학습 조건과 검증 방법 변경</h2>
      <div className="flow">
        <span>실제 통화 음질 분석</span>
        <span>학습 음성 8 kHz 변환</span>
        <span>Qwen3-ASR 미세 조정</span>
        <span>실제 통화 녹음 검증</span>
      </div>
      <div className="grid two">
        <div>
          <h3>처음 시도한 방법</h3>
          <p>
            통화 음성을 16 kHz로 변환했지만 이미 사라진 주파수 정보는 복원되지 않아 같은 오류가
            남았습니다.
          </p>
        </div>
        <div>
          <h3>채택한 방법</h3>
          <p>
            학습 음성을 전화망과 같은 8 kHz 조건으로 바꿔 모델을 다시 학습했습니다. 실제 통화 녹음으로
            시험해 인식 오류가 해결됐는지 확인했습니다.
          </p>
        </div>
      </div>
      <h2>무음과 문장 반복에 대한 추가 조치</h2>
      <dl>
        <div>
          <dt>무음 오인식</dt>
          <dd>무음 확률 기준을 0.9로 조정하고 200ms 미만의 짧은 소리는 인식 요청에서 제외했습니다.</dd>
        </div>
        <div>
          <dt>이전 문맥의 누적</dt>
          <dd>이전 발화가 답변에 반복되는 현상을 줄이기 위해 직전 대화 중 최근 200자만 전달했습니다.</dd>
        </div>
        <div>
          <dt>출력 변동</dt>
          <dd>같은 음성에 인식 결과가 달라지는 현상을 줄이기 위해 디코딩 온도를 0으로 고정했습니다.</dd>
        </div>
      </dl>
    </div>
  )
}
