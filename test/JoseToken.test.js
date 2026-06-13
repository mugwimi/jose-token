const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("JoseToken", function () {
  let token, owner, addr1, addr2;

  const INITIAL_SUPPLY = 100_000n;
  const MAX_SUPPLY = 1_000_000n * 10n ** 18n;
  const toWei = (n) => ethers.parseEther(String(n));

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("JoseToken");
    token = await Factory.deploy(INITIAL_SUPPLY);
    await token.waitForDeployment();
  });

  describe("Deployment", function () {
    it("has correct name", async function () {
      expect(await token.name()).to.equal("JoseToken");
    });
    it("has correct symbol", async function () {
      expect(await token.symbol()).to.equal("JST");
    });
    it("has 18 decimals", async function () {
      expect(await token.decimals()).to.equal(18n);
    });
    it("mints initial supply to owner", async function () {
      expect(await token.balanceOf(owner.address))
        .to.equal(INITIAL_SUPPLY * 10n ** 18n);
    });
    it("sets correct total supply", async function () {
      expect(await token.totalSupply())
        .to.equal(INITIAL_SUPPLY * 10n ** 18n);
    });
    it("sets correct max supply", async function () {
      expect(await token.MAX_SUPPLY()).to.equal(MAX_SUPPLY);
    });
    it("sets owner correctly", async function () {
      expect(await token.owner()).to.equal(owner.address);
    });
    it("is not paused on deploy", async function () {
      expect(await token.paused()).to.equal(false);
    });
  });

  describe("Minting", function () {
    it("owner can mint tokens", async function () {
      await token.mint(addr1.address, toWei(1000));
      expect(await token.balanceOf(addr1.address)).to.equal(toWei(1000));
    });
    it("emits TokensMinted event", async function () {
      await expect(token.mint(addr1.address, toWei(500)))
        .to.emit(token, "TokensMinted")
        .withArgs(addr1.address, toWei(500));
    });
    it("non-owner cannot mint", async function () {
      await expect(
        token.connect(addr1).mint(addr1.address, toWei(1000))
      ).to.be.reverted;
    });
    it("cannot mint beyond max supply", async function () {
      await expect(
        token.mint(addr1.address, MAX_SUPPLY)
      ).to.be.revertedWith("Mint would exceed max supply");
    });
    it("remainingSupply decreases after mint", async function () {
      const before = await token.remainingSupply();
      await token.mint(addr1.address, toWei(1000));
      expect(await token.remainingSupply()).to.equal(before - toWei(1000));
    });
  });

  describe("Transfers", function () {
    it("transfers tokens between accounts", async function () {
      await token.transfer(addr1.address, toWei(100));
      expect(await token.balanceOf(addr1.address)).to.equal(toWei(100));
    });
    it("fails with insufficient balance", async function () {
      await expect(
        token.connect(addr1).transfer(addr2.address, toWei(1))
      ).to.be.reverted;
    });
    it("updates both balances correctly", async function () {
      const before = await token.balanceOf(owner.address);
      await token.transfer(addr1.address, toWei(100));
      expect(await token.balanceOf(owner.address)).to.equal(before - toWei(100));
      expect(await token.balanceOf(addr1.address)).to.equal(toWei(100));
    });
  });

  describe("Burning", function () {
    it("holder can burn their own tokens", async function () {
      const before = await token.balanceOf(owner.address);
      await token.burn(toWei(100));
      expect(await token.balanceOf(owner.address)).to.equal(before - toWei(100));
    });
    it("reduces total supply on burn", async function () {
      const before = await token.totalSupply();
      await token.burn(toWei(100));
      expect(await token.totalSupply()).to.equal(before - toWei(100));
    });
    it("cannot burn more than balance", async function () {
      await expect(token.burn(toWei(999_999_999))).to.be.reverted;
    });
  });

  describe("Pause", function () {
    it("owner can pause", async function () {
      await token.pause();
      expect(await token.paused()).to.equal(true);
    });
    it("owner can unpause", async function () {
      await token.pause();
      await token.unpause();
      expect(await token.paused()).to.equal(false);
    });
    it("transfers fail when paused", async function () {
      await token.pause();
      await expect(
        token.transfer(addr1.address, toWei(100))
      ).to.be.reverted;
    });
    it("transfers succeed after unpause", async function () {
      await token.pause();
      await token.unpause();
      await expect(
        token.transfer(addr1.address, toWei(100))
      ).not.to.be.reverted;
    });
    it("non-owner cannot pause", async function () {
      await expect(token.connect(addr1).pause()).to.be.reverted;
    });
    it("emits ContractPaused event", async function () {
      await expect(token.pause())
        .to.emit(token, "ContractPaused")
        .withArgs(owner.address);
    });
    it("emits ContractUnpaused event", async function () {
      await token.pause();
      await expect(token.unpause())
        .to.emit(token, "ContractUnpaused")
        .withArgs(owner.address);
    });
  });

  describe("Holders", function () {
    it("tracks owner as initial holder", async function () {
      const holders = await token.getHolders();
      expect(holders).to.include(owner.address);
    });
    it("adds new holder on transfer", async function () {
      await token.transfer(addr1.address, toWei(100));
      const holders = await token.getHolders();
      expect(holders).to.include(addr1.address);
    });
    it("tracks holder count correctly", async function () {
      await token.transfer(addr1.address, toWei(100));
      await token.transfer(addr2.address, toWei(100));
      expect(await token.holderCount()).to.equal(3n);
    });
    it("does not double-count existing holders", async function () {
      await token.transfer(addr1.address, toWei(100));
      await token.transfer(addr1.address, toWei(100));
      expect(await token.holderCount()).to.equal(2n);
    });
  });

  describe("Approvals", function () {
    it("approves spender correctly", async function () {
      await token.approve(addr1.address, toWei(500));
      expect(await token.allowance(owner.address, addr1.address))
        .to.equal(toWei(500));
    });
    it("transferFrom works with approval", async function () {
      await token.approve(addr1.address, toWei(200));
      await token.connect(addr1).transferFrom(
        owner.address, addr2.address, toWei(200)
      );
      expect(await token.balanceOf(addr2.address)).to.equal(toWei(200));
    });
    it("fails transferFrom without approval", async function () {
      await expect(
        token.connect(addr1).transferFrom(
          owner.address, addr2.address, toWei(200)
        )
      ).to.be.reverted;
    });
  });
});