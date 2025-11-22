import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("OpSepoliaModule", (m) => {
  const incByParam = m.getParameter("incBy");

  const counter = m.contract("Counter");
  m.call(counter, "incBy", [incByParam]);

  return { counter };
});
