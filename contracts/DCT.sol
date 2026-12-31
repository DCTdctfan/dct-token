// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title DCT
 * @notice Fixed-supply DCT token. No mint, burn, pause, blacklist,
 *         transfer-tax, upgrade, or owner/admin functions are added.
 * @dev The full supply is minted once to the treasury address at deployment.
 */
contract DCT is ERC20 {
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10 ** 18;

    constructor(address initialTreasury) ERC20("DCT", "DCT") {
        require(initialTreasury != address(0), "DCT: zero treasury");
        _mint(initialTreasury, MAX_SUPPLY);
    }
}
