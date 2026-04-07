const PAIN_TYPES = [
  { id: 'stabbing', label: '찌르는 통증', emoji: '🗡️' },
  { id: 'aching', label: '뻐근함', emoji: '😣' },
  { id: 'numbness', label: '저림', emoji: '💤' },
  { id: 'swelling', label: '붓기', emoji: '🫧' },
  { id: 'burning', label: '화끈거림', emoji: '🔥' },
  { id: 'movement', label: '움직일 때 심함', emoji: '🚶' },
]

const PAIN_EMOJI = ['😊', '🙂', '😐', '😕', '😟', '😣', '😖', '😫', '😭', '😱', '🤯']

export default function PainDetails({ form, updateForm, errors }) {
  const toggleType = (id) => {
    const cur = form.painTypes
    updateForm({
      painTypes: cur.includes(id) ? cur.filter((t) => t !== id) : [...cur, id],
    })
  }

  const intensity = form.painIntensity

  return (
    <div>
      {/* Pain intensity */}
      <div className="section-card">
        <div className="section-title">📊 통증 강도</div>

        <div className="pain-value-display">
          <span className="pain-emoji">{PAIN_EMOJI[intensity]}</span>
          {intensity} <span style={{ fontSize: 20, color: 'var(--text-muted)', fontWeight: 400 }}>/ 10</span>
        </div>

        <div className="slider-wrap" style={{ marginTop: 16 }}>
          <input
            className="pain-slider"
            type="range"
            min={0}
            max={10}
            step={1}
            value={intensity}
            onChange={(e) => updateForm({ painIntensity: Number(e.target.value) })}
          />
          <div className="pain-scale-labels">
            <span>0 (없음)</span>
            <span>5 (중간)</span>
            <span>10 (극심)</span>
          </div>
        </div>
      </div>

      {/* Duration */}
      <div className="section-card">
        <div className="section-title">⏱️ 증상 기간</div>
        <div className="field">
          <input
            className={`field-input ${errors.painDuration ? 'error' : ''}`}
            type="text"
            placeholder="예: 3일 전부터, 2주 전부터, 3개월째"
            value={form.painDuration}
            onChange={(e) => updateForm({ painDuration: e.target.value })}
          />
          {errors.painDuration && <div className="field-error">{errors.painDuration}</div>}
        </div>
      </div>

      {/* Pain types */}
      <div className="section-card">
        <div className="section-title">🔍 통증 유형</div>
        {errors.painTypes && <div className="field-error" style={{ marginBottom: 12 }}>{errors.painTypes}</div>}
        <div className="chips-grid">
          {PAIN_TYPES.map(({ id, label, emoji }) => (
            <button
              key={id}
              className={`chip ${form.painTypes.includes(id) ? 'selected' : ''}`}
              onClick={() => toggleType(id)}
              type="button"
            >
              {emoji} {label}
            </button>
          ))}
        </div>
      </div>

      {/* Memo */}
      <div className="section-card">
        <div className="section-title">📝 추가 메모</div>
        <div className="field">
          <textarea
            className="field-input"
            placeholder="기타 증상이나 특이사항을 자유롭게 작성해 주세요."
            value={form.memo}
            onChange={(e) => updateForm({ memo: e.target.value })}
            rows={4}
          />
        </div>
      </div>
    </div>
  )
}
