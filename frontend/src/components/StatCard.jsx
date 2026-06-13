export default function StatCard({ label, value, color = '#534ab7', sub }) {
  return (
    <div style={{
      background: '#1a1a2e',
      border: '1px solid #2d2d4e',
      borderRadius: '12px',
      padding: '1.25rem',
      borderTop: `3px solid ${color}`
    }}>
      <div style={{
        fontSize: '11px',
        color: '#6b7280',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: '8px'
      }}>
        {label}
      </div>
      <div style={{
        fontSize: '22px',
        fontWeight: '500',
        color: '#e2e8f0'
      }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
          {sub}
        </div>
      )}
    </div>
  )
}