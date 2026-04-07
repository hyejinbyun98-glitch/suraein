const BODY_AREAS = [
  { id: 'head', label: '머리' },
  { id: 'neck', label: '목' },
  { id: 'left-shoulder', label: '왼쪽 어깨' },
  { id: 'right-shoulder', label: '오른쪽 어깨' },
  { id: 'left-arm', label: '왼쪽 팔' },
  { id: 'right-arm', label: '오른쪽 팔' },
  { id: 'left-hand', label: '왼쪽 손' },
  { id: 'right-hand', label: '오른쪽 손' },
  { id: 'chest', label: '가슴' },
  { id: 'abdomen', label: '복부' },
  { id: 'upper-back', label: '등 위' },
  { id: 'lower-back', label: '허리' },
  { id: 'hip', label: '엉덩이' },
  { id: 'left-thigh', label: '왼쪽 허벅지' },
  { id: 'right-thigh', label: '오른쪽 허벅지' },
  { id: 'left-knee', label: '왼쪽 무릎' },
  { id: 'right-knee', label: '오른쪽 무릎' },
  { id: 'left-leg', label: '왼쪽 종아리' },
  { id: 'right-leg', label: '오른쪽 종아리' },
  { id: 'left-foot', label: '왼쪽 발' },
  { id: 'right-foot', label: '오른쪽 발' },
]

// SVG path data for each body area (front view, viewBox="0 0 200 480")
const AREA_PATHS = {
  head:            'M 82,10 Q 82,0 100,0 Q 118,0 118,10 L 120,50 Q 115,62 100,65 Q 85,62 80,50 Z',
  neck:            'M 88,64 L 112,64 L 112,80 L 88,80 Z',
  'left-shoulder': 'M 112,80 L 140,80 Q 155,82 160,100 L 145,105 Q 135,90 120,88 L 112,86 Z',
  'right-shoulder':'M 88,80 L 60,80 Q 45,82 40,100 L 55,105 Q 65,90 80,88 L 88,86 Z',
  'left-arm':      'M 145,105 L 162,105 L 166,175 L 148,175 Z',
  'right-arm':     'M 55,105 L 38,105 L 34,175 L 52,175 Z',
  'left-hand':     'M 148,175 L 166,175 L 168,200 L 146,200 Z',
  'right-hand':    'M 52,175 L 34,175 L 32,200 L 54,200 Z',
  chest:           'M 88,86 L 112,86 L 116,140 L 84,140 Z',
  abdomen:         'M 84,140 L 116,140 L 114,190 L 86,190 Z',
  'upper-back':    'M 86,190 L 114,190 L 112,220 L 88,220 Z',
  'lower-back':    'M 88,220 L 112,220 L 110,255 L 90,255 Z',
  hip:             'M 88,255 L 112,255 L 116,280 L 84,280 Z',
  'left-thigh':    'M 100,280 L 116,280 L 118,355 L 102,355 Z',
  'right-thigh':   'M 100,280 L 84,280 L 82,355 L 98,355 Z',
  'left-knee':     'M 102,355 L 118,355 L 118,380 L 102,380 Z',
  'right-knee':    'M 98,355 L 82,355 L 82,380 L 98,380 Z',
  'left-leg':      'M 102,380 L 118,380 L 118,445 L 102,445 Z',
  'right-leg':     'M 98,380 L 82,380 L 82,445 L 98,445 Z',
  'left-foot':     'M 102,445 L 122,445 L 122,460 L 100,460 Z',
  'right-foot':    'M 98,445 L 78,445 L 78,460 L 100,460 Z',
}

export default function BodySelector({ form, updateForm, errors }) {
  const toggle = (id) => {
    const current = form.painAreas
    const next = current.includes(id)
      ? current.filter((a) => a !== id)
      : [...current, id]
    updateForm({ painAreas: next })
  }

  const removeArea = (id) => {
    updateForm({ painAreas: form.painAreas.filter((a) => a !== id) })
  }

  return (
    <div>
      <div className="section-card">
        <div className="section-title">🫀 통증 부위 선택</div>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>
          인체 그림에서 아픈 부위를 눌러 선택하세요. 여러 곳 선택 가능합니다.
        </p>

        {errors.painAreas && <div className="field-error" style={{ marginBottom: 12 }}>{errors.painAreas}</div>}

        <div className="body-selector-wrap">
          <div className="body-svg-container">
            <svg viewBox="0 0 200 470" xmlns="http://www.w3.org/2000/svg">
              {/* body outline glow */}
              <ellipse cx="100" cy="235" rx="78" ry="220" fill="#f0faf5" stroke="#d1fae5" strokeWidth="2" />

              {BODY_AREAS.map(({ id }) => (
                <path
                  key={id}
                  d={AREA_PATHS[id]}
                  className={`body-area ${form.painAreas.includes(id) ? 'selected' : ''}`}
                  onClick={() => toggle(id)}
                >
                  <title>{BODY_AREAS.find((a) => a.id === id)?.label}</title>
                </path>
              ))}

              {/* Body outline labels */}
              <text x="100" y="34" textAnchor="middle" fontSize="9" fill="#374151" pointerEvents="none">머리</text>
              <text x="100" y="74" textAnchor="middle" fontSize="8" fill="#374151" pointerEvents="none">목</text>
              <text x="143" y="96" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">어깨</text>
              <text x="57" y="96" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">어깨</text>
              <text x="156" y="145" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">팔</text>
              <text x="44" y="145" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">팔</text>
              <text x="157" y="190" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">손</text>
              <text x="43" y="190" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">손</text>
              <text x="100" y="118" textAnchor="middle" fontSize="8" fill="#374151" pointerEvents="none">가슴</text>
              <text x="100" y="170" textAnchor="middle" fontSize="8" fill="#374151" pointerEvents="none">복부</text>
              <text x="100" y="207" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">등 위</text>
              <text x="100" y="240" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">허리</text>
              <text x="100" y="270" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">엉덩이</text>
              <text x="110" y="322" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">허벅지</text>
              <text x="90" y="322" textAnchor="middle" fontSize="7.5" fill="#374151" pointerEvents="none">허벅지</text>
              <text x="110" y="370" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">무릎</text>
              <text x="90" y="370" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">무릎</text>
              <text x="110" y="415" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">종아리</text>
              <text x="90" y="415" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">종아리</text>
              <text x="112" y="455" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">발</text>
              <text x="88" y="455" textAnchor="middle" fontSize="7" fill="#374151" pointerEvents="none">발</text>
            </svg>
          </div>

          <div className="selected-areas-wrap">
            <div className="selected-areas-title">선택된 부위</div>
            <div className="selected-tags">
              {form.painAreas.length === 0 ? (
                <span className="no-selection-hint">부위를 눌러 선택하세요</span>
              ) : (
                form.painAreas.map((id) => (
                  <span key={id} className="selected-tag">
                    {BODY_AREAS.find((a) => a.id === id)?.label}
                    <span
                      className="selected-tag-remove"
                      onClick={() => removeArea(id)}
                    >×</span>
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Also allow manual selection via chips for accessibility */}
      <div className="section-card">
        <div className="section-title">📋 부위 목록에서 선택</div>
        <div className="chips-grid">
          {BODY_AREAS.map(({ id, label }) => (
            <button
              key={id}
              className={`chip ${form.painAreas.includes(id) ? 'selected' : ''}`}
              onClick={() => toggle(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
