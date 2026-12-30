# Dapp Chain Token (DCT)

[中文说明](README.zh-CN.md) · [Project](https://dct.fan/project) · [BscScan](https://bscscan.com/token/0xc1D84483cDC018BdffC54afcEB892b3BB12E2da1)

DCT is a team-led project on BNB Smart Chain. This repository contains the Solidity token source and local tests. The website handles check-ins, off-chain points and reward requests separately.

| Token detail | Value |
| --- | --- |
| Network | BNB Smart Chain mainnet (56) |
| Project-listed contract | `0xc1D84483cDC018BdffC54afcEB892b3BB12E2da1` |
| On-chain name / symbol in source | DCT / DCT |
| Decimals | 18 |
| Total supply | 1,000,000,000 DCT |

[The constructor](contracts/DCT.sol) issues the full supply once to a nonzero treasury address. The source adds no external mint, pause, blacklist, transfer fee or upgrade function. Total supply does not describe current distribution.

## Reproduce the build

Use Node.js 24.2 or later in the repository root.

```sh
npm ci --ignore-scripts
npm run compile
npm test
```

The compiler uses Solidity 0.8.24, OpenZeppelin Contracts 5.6.1, the Paris EVM target and 200 optimizer runs. The build writes standard JSON input to `build/standard-input.json` and the ABI and bytecode to `build/DCT.json`.

The tests run in an in-memory EVM with synthetic accounts. They cover issuance, transfers, allowances and invalid operations. No wallet, RPC endpoint or funds are required. The tests do not establish a match with deployed bytecode or constitute an independent audit.

[Website](https://dct.fan/) · [English whitepaper](https://dct.fan/docs/DCT-Token-Whitepaper-1.1-EN.pdf) · [X](https://x.com/DCTdctfan) · [Email](mailto:dct@dct.fan)
