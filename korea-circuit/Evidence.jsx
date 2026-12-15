export default function Evidence({ id }) {
  if (id === 'ai-voice')
    return (
      <div className="evidence">
        <div>
          <div className="shots">
            <figure>
              <a
                href={import.meta.env.BASE_URL + 'images/gigapang/chat-1.png'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  alt="상담 조건 입력"
                  src={import.meta.env.BASE_URL + 'images/gigapang/chat-1.png'}
                />
              </a>
              <figcaption>상담 조건 입력</figcaption>
            </figure>
            <figure>
              <a
                href={import.meta.env.BASE_URL + 'images/gigapang/chat-2.png'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  alt="결합 할인과 요금 안내"
                  src={import.meta.env.BASE_URL + 'images/gigapang/chat-2.png'}
                />
              </a>
              <figcaption>결합 할인과 요금 안내</figcaption>
            </figure>
          </div>
        </div>
        <div>
          <h3>채팅에서 결합 할인과 월 요금을 안내하는 과정</h3>
          <p>
            고객이 통신사와 인터넷 속도를 먼저 답하고 나중에 TV 가입 여부를 알려줘도 앞선 조건을 기억해야
            합니다. 답변을 Redis에 저장하고 ChromaDB에서 조건에 맞는 상품을 찾아 할인 전후 월 요금을
            안내했습니다.
          </p>
        </div>
      </div>
    )
  if (id === 'aide')
    return (
      <div className="evidence">
        <div>
          <figure>
            <a
              href={import.meta.env.BASE_URL + 'images/aide/timetable-adjust.png'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="실제 구현 화면 · 시간표 조정"
                src={import.meta.env.BASE_URL + 'images/aide/timetable-adjust.png'}
              />
            </a>
            <figcaption>교사가 겹치는 수업을 확인하고 시간표를 조정하는 화면</figcaption>
          </figure>
        </div>
        <div>
          <h3>질문 61개로 비교한 두 방식</h3>
          <div className="metric">
            <b>정확도</b>
            <div>
              <i style={{ width: '77.9%' }}></i>77.9%
            </div>
            <div>
              <i style={{ width: '86.9%' }}></i>86.9%
            </div>
          </div>
          <div className="metric">
            <b>응답시간 중앙값</b>
            <div>
              <i style={{ width: '100%' }}></i>1,409 ms
            </div>
            <div>
              <i style={{ width: '37.26%' }}></i>525 ms
            </div>
          </div>
          <p>위는 ReAct, 아래는 직접 도구 호출 결과입니다.</p>
        </div>
      </div>
    )
  if (id === 'uwb')
    return (
      <div className="evidence">
        <div>
          <div className="metric">
            <b>2차원 위치 오차 · RMSE</b>
            <div>
              <i style={{ width: '100%' }}></i>224 cm
            </div>
            <div>
              <i style={{ width: '31.7%' }}></i>71 cm
            </div>
          </div>
          <p>10,000회 시뮬레이션에서 평균제곱근오차가 224cm에서 71cm로 줄었습니다.</p>
        </div>
        <div>
          <h3>앵커 배치 최적화 결과</h3>
          <div className="metric">
            <b>앵커 배치 지표 · HDOP</b>
            <div>
              <i style={{ width: '100%' }}></i>40.12
            </div>
            <div>
              <i style={{ width: '8.52%' }}></i>3.42
            </div>
          </div>
          <p>앵커 배치가 위치 오차에 미치는 영향을 나타내는 지표입니다. 값이 낮을수록 유리합니다.</p>
        </div>
      </div>
    )
  if (id === 'epts')
    return (
      <figure>
        <a
          href={import.meta.env.BASE_URL + 'images/epts/04-report.png'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img alt="선수 분석 리포트" src={import.meta.env.BASE_URL + 'images/epts/04-report.png'} />
        </a>
        <figcaption>선수 분석 리포트</figcaption>
      </figure>
    )
  if (id === 'aivle-minip1')
    return <p>실제 불만족 고객 중 모델이 찾아낸 비율인 재현율이 0.81에서 0.96으로 높아졌습니다.</p>
  return null
}
