import { useState } from 'react'
import { getAddress, isAddress, ZeroAddress } from 'ethers'

export default function App() {
  const [address, setAddress] = useState('')
  const value = address.trim()
  const valid = /^0x[0-9a-fA-F]{40}$/.test(value) && isAddress(value)
  const normalized = valid ? getAddress(value) : null

  return (
    <main>
      <strong>RECLAIM X</strong>
      <h1>Review an address</h1>
      <p>Check the format of a public Ethereum or Polygon address on this device.</p>
      <label htmlFor="address">Public wallet address</label>
      <input id="address" placeholder="0x…" value={address} autoComplete="off"
        spellCheck={false} onChange={event => setAddress(event.target.value)} />
      <output htmlFor="address" aria-live="polite">
        {!value ? 'Enter a public address only.' : !valid ? 'Check the length, characters and capitalization.'
          : normalized === ZeroAddress ? 'Zero address. Do not use as a recovery destination.'
          : 'Checksummed address • ' + normalized}
      </output>
      <button type="button" onClick={() => setAddress('')}>Clear</button>
      <p>Format checks cannot confirm ownership or recover funds. Recovery contracts are disconnected. Never enter a seed phrase or private key.</p>
    </main>
  )
}
