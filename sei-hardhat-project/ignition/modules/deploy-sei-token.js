const { buildModule } = require('@nomicfoundation/hardhat-ignition/modules');

module.exports = buildModule('SeiTokenModule', (m) => {
  const deployer = m.getAccount(0);

  const seiToken = m.contract('SeiToken', [deployer]);

  return { seiToken };
});
