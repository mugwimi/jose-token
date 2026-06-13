import { useState, useCallback } from 'react'
import { ethers } from 'ethers'
import JoseTokenABI from '../contracts/JoseToken.json'

const CONTRACT_ADDRESS = '0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65'

export function useJoseToken() {
  const [contract, setContract]               = useState(null)
  const [account, setAccount]                 = useState('')
  const [balance, setBalance]                 = useState('0')
  const [totalSupply, setTotalSupply]         = useState('0')
  const [maxSupply, setMaxSupply]             = useState('0')
  const [remainingSupply, setRemainingSupply] = useState('0')
  const [isPaused, setIsPaused]               = useState(false)
  const [isOwner, setIsOwner]                 = useState(false)
  const [holderCount, setHolderCount]         = useState('0')
  const [loading, setLoading]                 = useState(false)
  const [txHash, setTxHash]                   = useState('')
  const [error, setError]                     = useState('')
  const [connected, setConnected]             = useState(false)

  const loadData = useCallback(async (_contract, _account) => {
    try {
      const bal      = await _contract.balanceOf(_account)
      const supply   = await _contract.totalSupply()
      const max      = await _contract.MAX_SUPPLY()
      const remain   = await _contract.remainingSupply()
      const paused   = await _contract.paused()
      const owner    = await _contract.owner()
      const holders  = await _contract.holderCount()

      setBalance(ethers.formatEther(bal))
      setTotalSupply(ethers.formatEther(supply))
      setMaxSupply(ethers.formatEther(max))
      setRemainingSupply(ethers.formatEther(remain))
      setIsPaused(paused)
      setIsOwner(owner.toLowerCase() === _account.toLowerCase())
      setHolderCount(holders.toString())
    } catch (err) {
      console.error('loadData error:', err)
      setError('Failed to load token data: ' + (err.message || ''))
    }
  }, [])

  const connect = async () => {
    try {
      setError('')

      if (!window.ethereum) {
        setError('MetaMask not detected. Please install MetaMask.')
        return
      }

      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' })

      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer   = await provider.getSigner()
      const _account = await signer.getAddress()

      // Check we are on Sepolia (chainId 11155111)
      const network = await provider.getNetwork()
      const chainId = Number(network.chainId)

      if (chainId !== 11155111) {
        setError('Wrong network. Please switch MetaMask to Sepolia testnet (Chain ID: 11155111).')
        return
      }

      const _contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        JoseTokenABI.abi,
        signer
      )

      setContract(_contract)
      setAccount(_account)
      setConnected(true)

      await loadData(_contract, _account)

      // Listen for changes
      window.ethereum.on('accountsChanged', () => window.location.reload())
      window.ethereum.on('chainChanged', () => window.location.reload())

    } catch (err) {
      console.error('connect error:', err)
      setError(err.message || 'Failed to connect wallet')
      setConnected(false)
    }
  }

  const sendTx = async (txPromise) => {
    setLoading(true)
    setError('')
    setTxHash('')
    try {
      const tx = await txPromise
      setTxHash(tx.hash)
      await tx.wait()
      await loadData(contract, account)
    } catch (err) {
      console.error('tx error:', err)
      setError(err.reason || err.message || 'Transaction failed')
    } finally {
      setLoading(false)
    }
  }

  const mint     = (to, amount)  => sendTx(contract.mint(to, ethers.parseEther(amount)))
  const transfer = (to, amount)  => sendTx(contract.transfer(to, ethers.parseEther(amount)))
  const burn     = (amount)      => sendTx(contract.burn(ethers.parseEther(amount)))
  const pause    = ()            => sendTx(contract.pause())
  const unpause  = ()            => sendTx(contract.unpause())

  return {
    account, balance, totalSupply, maxSupply,
    remainingSupply, isPaused, isOwner, holderCount,
    loading, txHash, error, connected,
    connect, mint, transfer, burn, pause, unpause
  }
}