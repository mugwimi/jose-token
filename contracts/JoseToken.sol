// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title JoseToken
 * @author Jose
 * @notice ERC-20 token with minting, burning and pause functionality
 * @dev Portfolio project — targeting Coinbase/Ripple/Binance.US
 */
contract JoseToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable {

    uint256 public constant MAX_SUPPLY = 1_000_000 * 10 ** 18;

    address[] private _holders;
    mapping(address => bool) private _isHolder;

    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    event ContractPaused(address indexed by);
    event ContractUnpaused(address indexed by);

    /**
     * @param initialSupply Whole token amount to mint on deploy
     */
    constructor(uint256 initialSupply)
        ERC20("JoseToken", "JST")
        Ownable(msg.sender)
    {
        require(
            initialSupply * 10 ** 18 <= MAX_SUPPLY,
            "Initial supply exceeds max supply"
        );
        _mintTokens(msg.sender, initialSupply * 10 ** 18);
    }

    /**
     * @notice Mint new tokens to any address — only owner
     */
    function mint(address to, uint256 amount) external onlyOwner {
        require(
            totalSupply() + amount <= MAX_SUPPLY,
            "Mint would exceed max supply"
        );
        _mintTokens(to, amount);
        emit TokensMinted(to, amount);
    }

    /**
     * @notice Pause all transfers — only owner
     */
    function pause() external onlyOwner {
        _pause();
        emit ContractPaused(msg.sender);
    }

    /**
     * @notice Unpause transfers — only owner
     */
    function unpause() external onlyOwner {
        _unpause();
        emit ContractUnpaused(msg.sender);
    }

    /**
     * @notice How many tokens remain mintable
     */
    function remainingSupply() external view returns (uint256) {
        return MAX_SUPPLY - totalSupply();
    }

    /**
     * @notice All addresses that have ever held JST
     */
    function getHolders() external view returns (address[] memory) {
        return _holders;
    }

    /**
     * @notice Total unique holder count
     */
    function holderCount() external view returns (uint256) {
        return _holders.length;
    }

    function _mintTokens(address to, uint256 amount) internal {
        _mint(to, amount);
        _trackHolder(to);
    }

    function _trackHolder(address account) internal {
        if (!_isHolder[account] && account != address(0)) {
            _isHolder[account] = true;
            _holders.push(account);
        }
    }

    function _update(
        address from,
        address to,
        uint256 value
    ) internal override(ERC20, ERC20Pausable) {
        super._update(from, to, value);
        if (to != address(0)) {
            _trackHolder(to);
        }
    }
}