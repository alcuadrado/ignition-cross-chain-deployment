import { network } from "hardhat";

import SepoliaModule from "./ignition/modules/SepoliaModule.js";
import OpSepoliaModule from "./ignition/modules/OpSepoliaModule.js";

const sepolia = await network.connect("sepolia");

const { counter } = await sepolia.ignition.deploy(SepoliaModule, {
  displayUi: true,
});

console.log();
console.log();

const xInSepolia = await counter.read.x();
console.log(">> Counter deployed in sepolia");
console.log(">> x:", xInSepolia);

console.log();
console.log();

const opSepolia = await network.connect("opSepolia");

const { counter: counterOpSepolia } = await opSepolia.ignition.deploy(
  OpSepoliaModule,
  {
    displayUi: true,
    parameters: {
      OpSepoliaModule: {
        incBy: xInSepolia,
      },
    },
  }
);

const xInOpSepolia = await counterOpSepolia.read.x();
console.log(">> Counter deployed in opSepolia");
console.log(">> x:", xInOpSepolia);
