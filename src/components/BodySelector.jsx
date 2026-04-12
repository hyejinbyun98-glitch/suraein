// 이미지 위 핫스팟 위치 (단위: %, 이미지 컨테이너 기준)
// left/top = 왼쪽 상단 기준, width/height = 크기
// rx = border-radius (타원 형태 표현용, 0이면 직사각형)
const HOTSPOTS = [
  { id: 'head',            label: '머리',        top: 1,   left: 36, width: 28, height: 12, rx: '50%' },
  { id: 'neck',            label: '목',          top: 12,  left: 42, width: 16, height: 5,  rx: '8px' },
  { id: 'right-shoulder',  label: '오른쪽 어깨', top: 17,  left: 24, width: 18, height: 9,  rx: '50%' },
  { id: 'left-shoulder',   label: '왼쪽 어깨',   top: 17,  left: 58, width: 18, height: 9,  rx: '50%' },
  { id: 'chest',           label: '가슴',        top: 17,  left: 38, width: 24, height: 15, rx: '6px' },
  { id: 'right-arm',       label: '오른쪽 팔',   top: 25,  left: 18, width: 12, height: 24, rx: '20px' },
  { id: 'left-arm',        label: '왼쪽 팔',     top: 25,  left: 70, width: 12, height: 24, rx: '20px' },
  { id: 'abdomen',         label: '복부',        top: 32,  left: 38, width: 24, height: 14, rx: '6px' },
  { id: 'right-hand',      label: '오른쪽 손',   top: 48,  left: 17, width: 11, height: 8,  rx: '50%' },
  { id: 'left-hand',       label: '왼쪽 손',     top: 48,  left: 72, width: 11, height: 8,  rx: '50%' },
  { id: 'upper-back',      label: '등',          top: 46,  left: 34, width: 14, height: 10, rx: '6px' },
  { id: 'lower-back',      label: '허리',        top: 46,  left: 52, width: 14, height: 10, rx: '6px' },
  { id: 'hip',             label: '엉덩이',      top: 56,  left: 34, width: 32, height: 8,  rx: '6px' },
  { id: 'right-thigh',     label: '오른쪽 허벅지', top: 63, left: 35, width: 13, height: 17, rx: '20px' },
  { id: 'left-thigh',      label: '왼쪽 허벅지', top: 63,  left: 52, width: 13, height: 17, rx: '20px' },
  { id: 'right-knee',      label: '오른쪽 무릎', top: 79,  left: 36, width: 12, height: 6,  rx: '50%' },
  { id: 'left-knee',       label: '왼쪽 무릎',   top: 79,  left: 52, width: 12, height: 6,  rx: '50%' },
  { id: 'right-leg',       label: '오른쪽 종아리', top: 84, left: 37, width: 11, height: 12, rx: '20px' },
  { id: 'left-leg',        label: '왼쪽 종아리', top: 84,  left: 52, width: 11, height: 12, rx: '20px' },
  { id: 'right-foot',      label: '오른쪽 발',   top: 95,  left: 34, width: 14, height: 5,  rx: '6px' },
  { id: 'left-foot',       label: '왼쪽 발',     top: 95,  left: 52, width: 14, height: 5,  rx: '6px' },
]

const BODY_AREAS = HOTSPOTS.map(({ id, label }) => ({ id, label }))

const BODY_IMAGE = import.meta.env.BASE_URL + 'body-figure.avif'

export default function BodySelector({ form, updateForm, errors }) {
  const toggle = (id) => {
    const current = form.painAreas
    updateForm({
      painAreas: current.includes(id)
        ? current.filter((a) => a !== id)
        : [...current, id],
    })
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

        {errors.painAreas && (
          <div className="field-error" style={{ marginBottom: 12 }}>{errors.painAreas}</div>
        )}

        {/* 이미지 + 오버레이 핫스팟 */}
        <div className="body-img-wrap">
          <img
            src={BODY_IMAGE}
            alt="인체 전면도"
            className="body-img"
            draggable={false}
          />

          {HOTSPOTS.map(({ id, label, top, left, width, height, rx }) => {
            const selected = form.painAreas.includes(id)
            return (
              <button
                key={id}
                type="button"
                title={label}
                onClick={() => toggle(id)}
                className={`body-hotspot ${selected ? 'body-hotspot-active' : ''}`}
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                  borderRadius: rx,
                }}
              >
                {selected && (
                  <span className="hotspot-label">{label}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* 선택된 부위 태그 */}
        <div className="selected-areas-wrap" style={{ marginTop: 16 }}>
          <div className="selected-areas-title">선택된 부위</div>
          <div className="selected-tags">
            {form.painAreas.length === 0 ? (
              <span className="no-selection-hint">부위를 눌러 선택하세요</span>
            ) : (
              form.painAreas.map((id) => (
                <span key={id} className="selected-tag">
                  {BODY_AREAS.find((a) => a.id === id)?.label}
                  <span className="selected-tag-remove" onClick={() => removeArea(id)}>×</span>
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 칩 버튼 보조 선택 */}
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
