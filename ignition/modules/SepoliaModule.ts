import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("SepoliaModule", (m) => {
  const counter = m.contract("Counter");

  m.call(counter, "inc");

  return { counter };
});
