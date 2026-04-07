const TREATMENTS = [
  { id: 'tonic', label: '보약', emoji: '🍵', desc: '체질 개선 및 건강 증진' },
  { id: 'herbal', label: '첩약', emoji: '🌿', desc: '증상별 맞춤 한약' },
  { id: 'acupuncture', label: '침 치료', emoji: '🪡', desc: '경혈 자극 통증 완화' },
  { id: 'physical', label: '물리치료', emoji: '⚡', desc: '전기·온열·수기 치료' },
]

export default function TreatmentSelector({ form, updateForm, errors }) {
  const toggle = (id) => {
    const cur = form.treatments
    updateForm({
      treatments: cur.includes(id) ? cur.filter((t) => t !== id) : [...cur, id],
    })
  }

  return (
    <div>
      <div className="section-card">
        <div className="section-title">💊 치료 항목 선택</div>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
          원하시는 치료 항목을 모두 선택해 주세요.
        </p>

        {errors.treatments && <div className="field-error" style={{ marginBottom: 16 }}>{errors.treatments}</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {TREATMENTS.map(({ id, label, emoji, desc }) => (
            <button
              key={id}
              className={`chip chip-large ${form.treatments.includes(id) ? 'selected' : ''}`}
              onClick={() => toggle(id)}
              type="button"
            >
              <span className="chip-icon">{emoji}</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{label}</div>
                <div style={{ fontSize: 13, opacity: 0.75, fontWeight: 400 }}>{desc}</div>
              </div>
              {form.treatments.includes(id) && (
                <span style={{ marginLeft: 'auto', fontSize: 22 }}>✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
