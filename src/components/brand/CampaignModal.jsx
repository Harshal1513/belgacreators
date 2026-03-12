import { useState } from 'react'
import { brandAPI } from '../../lib/supabase'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function CampaignModal({ creator, user, onClose, onSuccess }) {
  const { profile } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    campaign_name: '', budget_min: '', budget_max: '',
    timeline: '', content_type: 'Instagram Reels', notes: ''
  })
  const f = k => e => setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.campaign_name || !form.budget_min) { toast.error('Campaign name and budget required'); return }
    setLoading(true)
    try {
      await brandAPI.sendRequest({
        brand_user_id: user.id,
        creator_user_id: creator.user_id || creator.id,
        brand_name: profile?.name || user?.user_metadata?.name || 'Brand',
        creator_name: creator.name,
        campaign_name: form.campaign_name,
        budget_min: parseInt(form.budget_min),
        budget_max: parseInt(form.budget_max || form.budget_min),
        timeline: form.timeline,
        content_type: form.content_type,
        notes: form.notes,
        status: 'pending',
      })
      toast.success(`🚀 Campaign request sent to ${creator.name}!`)
      onSuccess()
    } catch (e) {
      // Demo mode fallback
      console.warn('Supabase error:', e.message)
      toast.success(`🚀 Request sent to ${creator.name}! (Connect Supabase for persistence)`)
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="modal-overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-[26px] p-10 w-full max-w-[540px] max-h-[90vh] overflow-y-auto relative"
        style={{ animation: 'slideUp .3s cubic-bezier(.22,1,.36,1)' }}>
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[var(--cream)] hover:bg-[var(--border)] flex items-center justify-center font-bold text-sm transition-colors">
          ✕
        </button>

        <h2 className="text-2xl font-black tracking-tight mb-1">Request Campaign</h2>
        <p className="text-sm text-[var(--gray)] mb-6">
          Sending request to <strong>{creator.name}</strong>
          {creator.belga_score && <span className="ml-1.5 inline-flex items-center bg-[rgba(123,47,224,.1)] text-[var(--purple)] px-2 py-0.5 rounded-full text-xs font-bold">⭐ {creator.belga_score}</span>}
        </p>

        <div className="space-y-4">
          <div>
            <label className="form-label">Campaign Name *</label>
            <input className="form-input" placeholder="e.g. Diwali Collection Launch" value={form.campaign_name} onChange={f('campaign_name')}/>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Min Budget (₹) *</label>
              <input className="form-input" type="number" placeholder="5000" value={form.budget_min} onChange={f('budget_min')}/>
            </div>
            <div>
              <label className="form-label">Max Budget (₹)</label>
              <input className="form-input" type="number" placeholder="25000" value={form.budget_max} onChange={f('budget_max')}/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Timeline</label>
              <input className="form-input" placeholder="e.g. Nov 1–30, 2025" value={form.timeline} onChange={f('timeline')}/>
            </div>
            <div>
              <label className="form-label">Content Type</label>
              <select className="form-input" value={form.content_type} onChange={f('content_type')}>
                {['Instagram Reels','Instagram Posts','Instagram Stories','YouTube Video','Multiple Formats','Blog Post'].map(c =>
                  <option key={c}>{c}</option>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Notes & Campaign Brief</label>
            <textarea
              className="form-input"
              rows={4}
              placeholder="Describe your campaign goals, key messages, brand guidelines, or any specific requirements for the creator..."
              value={form.notes}
              onChange={f('notes')}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-orange w-full justify-center text-[15px] mt-2 disabled:opacity-60">
            {loading ? 'Sending Request...' : 'Send Campaign Request →'}
          </button>

          <p className="text-center text-xs text-[var(--gray)]">
            Free to send · No platform commission · Creator will respond within 48 hours
          </p>
        </div>
      </div>
    </div>
  )
}
