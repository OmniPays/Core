const express = require("express");
const fs = require("fs");
const app = express();
const cors = require("cors");
const port = 8010;
const path = require("path");

const isVercel = process.env.VERCEL === "1";
const directory = isVercel
  ? path.join(__dirname, "..", "public")
  : "/workspace/.soroban";

  
const ALLOWED_NETWORKS = new Set(["mainnet", "testnet", "standalone", "futurenet"]);
const ALLOWED_CONTRACT_NAMES = new Set(["factory", "router"]);

app.use(cors({ origin: '*', methods: ['GET', 'OPTIONS'] }));

app.get("/", (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'omnipays-core-address-api',
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "omnipays-core-address-api",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/ready", (req, res) => {
  const required = ["mainnet.contracts.json", "testnet.contracts.json", "tokens.json"];
  const missing = required.filter((file) => !fs.existsSync(path.join(directory, file)));
  const ready = missing.length === 0;
  res.status(ready ? 200 : 503).json({
    status: ready ? "ready" : "degraded",
    missing,
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/version", (req, res) => {
  const pkgPath = path.join(__dirname, "package.json");
  let version = "1.0.0";
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    version = pkg.version || version;
  } catch (_) {}
  res.status(200).json({
    name: "omnipays-core-address-api",
    version,
    networks: Array.from(ALLOWED_NETWORKS),
  });
});
  
app.get("/api/tokens", (req, res) => {
  const tokensFile = path.join(directory, "tokens.json");
  if (fs.existsSync(tokensFile)) {
    res.set("Cache-Control", "no-store");
    return res.sendFile(tokensFile);
  }

  res.status(404).send({ error: "file not found" });
});
  
app.get("/api/random_tokens", (req, res) => {
  const tokensFile = path.join(directory, "random_tokens.json");
  if (fs.existsSync(tokensFile)) {
    res.set("Cache-Control", "no-store");
    return res.sendFile(tokensFile);
  }

  res.status(404).send({ error: "file not found" });
});
  
app.get("/api/:network/:contractName", (req, res) => {
  const { network, contractName } = req.params;
  if (!ALLOWED_NETWORKS.has(network) || !ALLOWED_CONTRACT_NAMES.has(contractName)) {
    return res.status(400).send({ error: "invalid network or contract name" });
  }
  const contractsFile = `${directory}/${network}.contracts.json`;

  if (fs.existsSync(contractsFile)) {
    let contractsData;
    try {
      contractsData = JSON.parse(fs.readFileSync(contractsFile, 'utf8'));
    } catch (error) {
      return res.status(500).send({ error: "invalid contracts file" });
    }

    // Check if the contract name exists in the "ids" section
    if (contractsData.ids && contractsData.ids[contractName]) {
      res.set("Cache-Control", "no-store");
      // Return the contract address
      return res.send({ address: contractsData.ids[contractName] });
    } else {
      // Contract name not found in the file
      return res.status(404).send({ error: "contract name not found" });
    }
  }
  
    // File not found
    res.status(404).send({ error: "file not found" });
  });
  
app.listen(port, () => {
  console.log(`[omnipays-core-address-api] listening on http://localhost:${port}`);
});
  
