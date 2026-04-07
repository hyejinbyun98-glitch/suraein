const PAIN_TYPE_LABELS = {
  stabbing: '찌르는 통증',
  aching: '뻐근함',
  numbness: '저림',
  swelling: '붓기',
  burning: '화끈거림',
  movement: '움직일 때 심함',
}

const TREATMENT_LABELS = {
  tonic: '보약',
  herbal: '첩약',
  acupuncture: '침 치료',
  physical: '물리치료',
}

const AREA_LABELS = {
  head: '머리', neck: '목',
  'left-shoulder': '왼쪽 어깨', 'right-shoulder': '오른쪽 어깨',
  'left-arm': '왼쪽 팔', 'right-arm': '오른쪽 팔',
  'left-hand': '왼쪽 손', 'right-hand': '오른쪽 손',
  chest: '가슴', abdomen: '복부',
  'upper-back': '등 위', 'lower-back': '허리',
  hip: '엉덩이',
  'left-thigh': '왼쪽 허벅지', 'right-thigh': '오른쪽 허벅지',
  'left-knee': '왼쪽 무릎', 'right-knee': '오른쪽 무릎',
  'left-leg': '왼쪽 종아리', 'right-leg': '오른쪽 종아리',
  'left-foot': '왼쪽 발', 'right-foot': '오른쪽 발',
}

const PAIN_EMOJI = ['😊', '🙂', '😐', '😕', '😟', '😣', '😖', '😫', '😭', '😱', '🤯']

function TagList({ items }) {
  return (
    <div className="summary-tags">
      {items.map((item) => (
        <span key={item} className="summary-tag">{item}</span>
      ))}
    </div>
  )
}

function Row({ label, children }) {
  return (
    <div className="summary-row">
      <span className="summary-label">{label}</span>
      <span className="summary-value">{children}</span>
    </div>
  )
}

export default function Summary({ form }) {
  return (
    <div>
      <div className="section-card" style={{ background: 'linear-gradient(135deg, #e8f5ee, #f0faf5)', border: '2px solid #a7f3d0' }}>
        <div style={{ textAlign: 'center', fontSize: 16, fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>
          ✅ 아래 내용을 확인하고 접수해 주세요
        </div>
        <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          내용이 맞으면 하단의 [접수하기] 버튼을 눌러주세요.
        </div>
      </div>

      {/* Personal info */}
      <div className="summary-block">
        <div className="summary-block-title">👤 인적 정보</div>
        <Row label="이름">{form.name}</Row>
        <Row label="생년월일">{form.birthDate}</Row>
        <Row label="연락처">{form.phone}</Row>
        <Row label="방문일">{form.visitDate}</Row>
      </div>

      {/* Pain areas */}
      <div className="summary-block">
        <div className="summary-block-title">🫀 통증 부위</div>
        <div className="summary-row">
          <TagList items={form.painAreas.map((id) => AREA_LABELS[id] || id)} />
        </div>
      </div>

      {/* Pain details */}
      <div className="summary-block">
        <div className="summary-block-title">📊 통증 상세</div>
        <Row label="통증 강도">
          <span className="pain-badge">
            {PAIN_EMOJI[form.painIntensity]} {form.painIntensity} / 10
          </span>
        </Row>
        <Row label="증상 기간">{form.painDuration}</Row>
        <div className="summary-row">
          <span className="summary-label">통증 유형</span>
          <TagList items={form.painTypes.map((id) => PAIN_TYPE_LABELS[id] || id)} />
        </div>
        {form.memo && <Row label="추가 메모">{form.memo}</Row>}
      </div>

      {/* Treatments */}
      <div className="summary-block">
        <div className="summary-block-title">💊 치료 항목</div>
        <div className="summary-row">
          <TagList items={form.treatments.map((id) => TREATMENT_LABELS[id] || id)} />
        </div>
      </div>
    </div>
  )
}
