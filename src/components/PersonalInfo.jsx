export default function PersonalInfo({ form, updateForm, errors }) {
  const handlePhone = (e) => {
    let v = e.target.value.replace(/\D/g, '')
    if (v.length <= 7) v = v.replace(/(\d{3})(\d{1,4})/, '$1-$2')
    else v = v.replace(/(\d{3})(\d{4})(\d{1,4})/, '$1-$2-$3')
    updateForm({ phone: v })
  }

  return (
    <div>
      <div className="section-card">
        <div className="section-title">👤 인적 정보</div>

        <div className="field">
          <label className="field-label">
            이름 <span className="required">*</span>
          </label>
          <input
            className={`field-input ${errors.name ? 'error' : ''}`}
            type="text"
            placeholder="홍길동"
            value={form.name}
            onChange={(e) => updateForm({ name: e.target.value })}
          />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>

        <div className="field">
          <label className="field-label">
            생년월일 <span className="required">*</span>
          </label>
          <input
            className={`field-input ${errors.birthDate ? 'error' : ''}`}
            type="date"
            value={form.birthDate}
            onChange={(e) => updateForm({ birthDate: e.target.value })}
          />
          {errors.birthDate && <div className="field-error">{errors.birthDate}</div>}
        </div>

        <div className="field">
          <label className="field-label">
            연락처 <span className="required">*</span>
          </label>
          <input
            className={`field-input ${errors.phone ? 'error' : ''}`}
            type="tel"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={handlePhone}
            inputMode="numeric"
            maxLength={13}
          />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </div>

        <div className="field">
          <label className="field-label">
            방문일 <span className="required">*</span>
          </label>
          <input
            className={`field-input ${errors.visitDate ? 'error' : ''}`}
            type="date"
            value={form.visitDate}
            onChange={(e) => updateForm({ visitDate: e.target.value })}
          />
          {errors.visitDate && <div className="field-error">{errors.visitDate}</div>}
        </div>
      </div>
    </div>
  )
}
