import { useJoseToken } from './hooks/useJoseToken'
import StatCard from './components/StatCard'
import ActionCard from './components/ActionCard'

const ETHERSCAN = 'https://sepolia.etherscan.io/address/0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65'

const INFO = [
  { label: 'Contract', value: '0xc6Ecbd99...8D65', mono: true },
  { label: 'Network', value: 'Ethereum Sepolia', mono: false },
  { label: 'Standard', value: 'ERC-20', mono: false },
  { label: 'Compiler', value: 'Solidity 0.8.20', mono: false },
  { label: 'Max supply', value: '1,000,000 JST', mono: false },
  { label: 'Features', value: 'Mint · Burn · Pause', mono: false },
]

const btn = (bg, extra) => ({
  height: '34px',
  padding: '0 16px',
  background: bg,
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: '500',
  cursor: 'pointer',
  ...extra
})

export default function App() {
  const {
    account, balance, totalSupply, maxSupply,
    remainingSupply, isPaused, isOwner, holderCount,
    loading, txHash, error, connected,
    connect, mint, transfer, burn, pause, unpause
  } = useJoseToken()

  const trunc = (a) => a ? a.slice(0, 6) + '...' + a.slice(-4) : ''
  const fmt = (n) => parseFloat(n).toLocaleString(undefined, { maximumFractionDigits: 2 })

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>

      {/* ── Navbar ── */}
      <nav style={{
        background: '#1a1a2e',
        borderBottom: '1px solid #2d2d4e',
        padding: '0 2rem',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: '#534ab7', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', fontWeight: '500', color: '#fff'
          }}>J</div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '500', color: '#e2e8f0' }}>JoseToken</div>
            <div style={{ fontSize: '11px', color: '#6b7280' }}>JST — Sepolia Testnet</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a href={ETHERSCAN} target="_blank" rel="noopener noreferrer" style={{
            fontSize: '12px', color: '#afa9ec', textDecoration: 'none',
            padding: '4px 12px', border: '1px solid #534ab744',
            borderRadius: '20px', background: '#534ab711'
          }}>
            Etherscan
          </a>
          {connected
            ? <div style={{
                fontSize: '12px', fontFamily: 'monospace', color: '#afa9ec',
                padding: '4px 12px', border: '1px solid #534ab744',
                borderRadius: '20px', background: '#534ab711'
              }}>{trunc(account)}</div>
            : <button onClick={connect} style={btn('#534ab7')}>
                Connect MetaMask
              </button>
          }
        </div>
      </nav>

      {/* ── Page ── */}
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#e2e8f0', marginBottom: '8px' }}>
          JoseToken <span style={{ color: '#534ab7' }}>(JST)</span>
        </h1>
        <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '2rem', maxWidth: '520px' }}>
          ERC-20 token with minting, burning and emergency pause.
          Built on OpenZeppelin. Verified on Ethereum Sepolia testnet.
        </p>

        {isPaused && (
          <div style={{
            marginBottom: '1rem', padding: '10px 16px',
            background: '#3a1a0a', border: '1px solid #d85a30',
            borderRadius: '8px', color: '#f09575', fontSize: '13px'
          }}>
            Token transfers are currently paused
          </div>
        )}

        {!connected ? (
          <div style={{
            textAlign: 'center', padding: '4rem 2rem',
            background: '#1a1a2e', borderRadius: '16px',
            border: '1px solid #2d2d4e'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>
            <h2 style={{ fontSize: '20px', fontWeight: '500', color: '#e2e8f0', marginBottom: '8px' }}>
              Connect your wallet
            </h2>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '24px' }}>
              Connect MetaMask on Sepolia testnet to interact with JoseToken
            </p>
            <button onClick={connect} style={btn('#534ab7', { height: '44px', padding: '0 32px', fontSize: '15px' })}>
              Connect MetaMask
            </button>
          </div>
        ) : (
          <div>

            {/* Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '12px', marginBottom: '2rem'
            }}>
              <StatCard label="Your balance" value={fmt(balance) + ' JST'} color="#534ab7" sub="Your JST holdings" />
              <StatCard label="Total supply" value={fmt(totalSupply) + ' JST'} color="#1d9e75" sub={'of ' + fmt(maxSupply) + ' max'} />
              <StatCard label="Remaining" value={fmt(remainingSupply) + ' JST'} color="#d85a30" sub="Available to mint" />
              <StatCard label="Holders" value={holderCount} color="#185fa5" sub="Unique addresses" />
              <StatCard label="Status" value={isPaused ? 'Paused' : 'Active'} color={isPaused ? '#d85a30' : '#1d9e75'} sub={isOwner ? 'You are the owner' : 'Connected'} />
            </div>

            {/* Error */}
            {error && (
              <div style={{
                padding: '12px 16px', background: '#3a1a0a',
                border: '1px solid #d85a30', borderRadius: '8px',
                color: '#f09575', fontSize: '13px', marginBottom: '1rem'
              }}>
                {error}
              </div>
            )}

            {/* Tx success */}
            {txHash && (
              <div style={{
                padding: '12px 16px', background: '#0a2a1a',
                border: '1px solid #1d9e75', borderRadius: '8px',
                fontSize: '13px', marginBottom: '1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
              }}>
                <span style={{ color: '#5dcaa5' }}>Transaction confirmed</span>
                
                  href={'https://sepolia.etherscan.io/tx/' + txHash}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#5dcaa5', fontSize: '12px', fontFamily: 'monospace', textDecoration: 'none' }}
                <a>
                  {txHash.slice(0, 10)}...{txHash.slice(-6)}
                </a>
              </div>
            )}

            {/* Actions */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px', marginBottom: '2rem'
            }}>
              <ActionCard
                title="Transfer tokens"
                fields={[
                  { name: 'to', label: 'Recipient address', placeholder: '0x...' },
                  { name: 'amount', label: 'Amount (JST)', placeholder: 'e.g. 100' }
                ]}
                buttonLabel="Transfer JST"
                buttonColor="#534ab7"
                loading={loading}
                onSubmit={function(v) { transfer(v.to, v.amount) }}
              />

              <ActionCard
                title="Burn tokens"
                fields={[
                  { name: 'amount', label: 'Amount to burn (JST)', placeholder: 'e.g. 100' }
                ]}
                buttonLabel="Burn JST"
                buttonColor="#d85a30"
                loading={loading}
                onSubmit={function(v) { burn(v.amount) }}
              />

              {isOwner && (
                <ActionCard
                  title="Mint tokens"
                  ownerOnly={true}
                  fields={[
                    { name: 'to', label: 'Recipient address', placeholder: '0x...' },
                    { name: 'amount', label: 'Amount to mint (JST)', placeholder: 'e.g. 1000' }
                  ]}
                  buttonLabel="Mint JST"
                  buttonColor="#1d9e75"
                  loading={loading}
                  onSubmit={function(v) { mint(v.to, v.amount) }}
                />
              )}

              {isOwner && (
                <div style={{
                  background: '#1a1a2e', border: '1px solid #2d2d4e',
                  borderRadius: '12px', padding: '1.25rem'
                }}>
                  <div style={{
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', marginBottom: '1rem'
                  }}>
                    <h3 style={{ fontSize: '14px', fontWeight: '500', color: '#e2e8f0', margin: 0 }}>
                      Emergency controls
                    </h3>
                    <span style={{
                      fontSize: '11px', padding: '2px 8px', borderRadius: '20px',
                      background: '#534ab722', color: '#afa9ec', border: '1px solid #534ab744'
                    }}>
                      Owner only
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px', lineHeight: '1.5' }}>
                    {isPaused ? 'Token is paused. Click unpause to resume.' : 'Pause all transfers in an emergency.'}
                  </p>
                  <button
                    onClick={isPaused ? unpause : pause}
                    disabled={loading}
                    style={btn(isPaused ? '#1d9e75' : '#d85a30', { width: '100%', cursor: loading ? 'not-allowed' : 'pointer' })}
                  >
                    {loading ? 'Waiting...' : isPaused ? 'Unpause transfers' : 'Pause transfers'}
                  </button>
                </div>
              )}
            </div>

            {/* Contract info */}
            <div style={{
              background: '#1a1a2e', border: '1px solid #2d2d4e',
              borderRadius: '12px', padding: '1.25rem'
            }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', color: '#e2e8f0', marginBottom: '12px' }}>
                Contract info
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {INFO.map(function(item, i) {
                  return (
                    <div key={i}>
                      <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '3px' }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontSize: '13px', color: '#e2e8f0',
                        fontFamily: item.mono ? 'monospace' : 'sans-serif'
                      }}>
                        {item.value}
                      </div>
                    </div>
                  )
                })}
              </div>
              
                href={ETHERSCAN}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block', marginTop: '14px',
                  fontSize: '12px', color: '#afa9ec', textDecoration: 'none',
                  padding: '6px 14px', border: '1px solid #534ab744',
                  borderRadius: '8px', background: '#534ab711'
                }}
              <a>
                View verified source on Etherscan
              </a>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}