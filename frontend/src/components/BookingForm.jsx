import { CreditCard } from 'lucide-react'

export function BookingForm({ members, coaches, selectedSlot, contactName, memberId, coachId, onContactName, onMemberId, onCoachId, onSubmit }) {
  const member = members.find((item) => item.id === Number(memberId))
  const coach = coaches.find((item) => item.id === Number(coachId))
  const courtFee = selectedSlot ? selectedSlot.price : 0
  const coachFee = coach ? coach.hourly_rate * 2 : 0
  const originalAmount = courtFee + coachFee
  const discountRate = member ? member.discount_rate : 1
  const payableAmount = (originalAmount * discountRate).toFixed(2)

  return (
    <section className="panel booking-panel">
      <div className="section-title">
        <CreditCard size={18} />
        <h2>在线预约与费用结算</h2>
      </div>
      <form onSubmit={onSubmit} className="form-grid">
        <label>
          预约人
          <input value={contactName} onChange={(event) => onContactName(event.target.value)} placeholder="输入姓名" />
        </label>
        <label>
          会员折扣
          <select value={memberId} onChange={(event) => onMemberId(event.target.value)}>
            {members.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} · {item.level} · {(item.discount_rate * 10).toFixed(1)}折
              </option>
            ))}
          </select>
        </label>
        <label>
          教练陪练
          <select value={coachId} onChange={(event) => onCoachId(event.target.value)}>
            <option value="">无需教练</option>
            {coaches.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} · {item.level} · ¥{item.hourly_rate.toFixed(0)}/小时
              </option>
            ))}
          </select>
        </label>
        <div className="settlement-box">
          <span>当前时段</span>
          <strong>{selectedSlot ? selectedSlot.label : '请选择可预约时段'}</strong>
          <span>场地费</span>
          <strong>¥{courtFee.toFixed(2)}</strong>
          {coach && (
            <>
              <span>教练服务费（2小时）</span>
              <strong>¥{coachFee.toFixed(2)}</strong>
            </>
          )}
          <span>原价合计</span>
          <strong>¥{originalAmount.toFixed(2)}</strong>
          <span>应付金额</span>
          <strong className="payable">¥{payableAmount}</strong>
        </div>
        <button className="primary-action" type="submit" disabled={!selectedSlot || !contactName.trim()}>
          提交预约
        </button>
      </form>
    </section>
  )
}
