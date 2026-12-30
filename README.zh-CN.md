# Dapp Chain Token（DCT）

[English](README.md) · [项目介绍](https://dct.fan/project) · [BscScan](https://bscscan.com/token/0xc1D84483cDC018BdffC54afcEB892b3BB12E2da1)

DCT 是由团队共同发起的 BNB 智能链项目。本仓库提供代币合约源码和本地测试。钱包签到、站内积分和奖励申请由网站单独处理。

| 项目 | 内容 |
| --- | --- |
| 网络 | BNB 智能链主网（链 ID 56） |
| 官网公布的合约地址 | `0xc1D84483cDC018BdffC54afcEB892b3BB12E2da1` |
| 源码中的名称和符号 | DCT / DCT |
| 小数位数 | 18 |
| 发行总量 | 1,000,000,000 DCT |

[合约构造函数](contracts/DCT.sol)在部署时将全部代币一次性发行至指定的非零金库地址。源码未添加外部增发、暂停、黑名单、转账税或升级功能。发行总量不能说明当前的持仓分布。

## 在本地复现编译

使用 Node.js 24.2 或更新版本，在仓库根目录运行以下命令。

```sh
npm ci --ignore-scripts
npm run compile
npm test
```

编译器为 Solidity 0.8.24，使用 OpenZeppelin Contracts 5.6.1，目标 EVM 为 Paris，优化参数为 200 次。标准输入保存在 `build/standard-input.json`，ABI 和字节码保存在 `build/DCT.json`。

测试在内存中的虚拟机运行，使用模拟账户检查发行、转账、授权和异常情况，无需钱包、节点或真实资金。测试结果不能证明源码与主网字节码一致，也不能替代独立审计。

[官网](https://dct.fan/) · [英文白皮书](https://dct.fan/docs/DCT-Token-Whitepaper-1.1-EN.pdf) · [X](https://x.com/DCTdctfan) · [邮箱](mailto:dct@dct.fan)
