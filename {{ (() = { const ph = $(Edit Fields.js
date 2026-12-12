{{ (() => {
  const fmt = (value, digits = 2) =>
    Number(value).toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });

  const positions = [
    { name: "Solana", quantity: 2, costPerCoin: 4050, data: $json.solana },
    { name: "Pyth", quantity: 856, costPerCoin: 3, data: $json["pyth-network"] }
  ];

  const results = positions.map((p) => {
    const cost = p.quantity * p.costPerCoin;
    const value = p.quantity * Number(p.data.php);
    const pnl = value - cost;
    const percent = (pnl / cost) * 100;
    const status = pnl > 0 ? "🟩PROFIT" : pnl < 0 ? "🟥LOSS" : "BREAK-EVEN";

    return p.name + " (" + p.quantity + "): value ₱" + fmt(value) +
      "\n💸cost ₱" + fmt(cost) + "\n" + status + " ₱" +
      fmt(Math.abs(pnl)) + " (" + percent.toFixed(2) + "%) \n";
  });

  const totalCost = positions.reduce((sum, p) => sum + p.quantity * p.costPerCoin, 0);
  const totalValue = positions.reduce((sum, p) => sum + p.quantity * Number(p.data.php), 0);
  const totalPnl = totalValue - totalCost;
  const totalPercent = (totalPnl / totalCost) * 100;
  const totalStatus = totalPnl > 0 ? "🟩PROFIT" : totalPnl < 0 ? "🟥LOSS" : "BREAK-EVEN";

  return [
    "Hourly crypto prices (PHP) Update",
    "Bitcoin: ₱" + fmt($json.bitcoin.php) + " (" +
      Number($json.bitcoin.php_24h_change).toFixed(2) + "% 24h)",
    "Solana: ₱" + fmt($json.solana.php) + " (" +
      Number($json.solana.php_24h_change).toFixed(2) + "% 24h)",
    "Pyth: ₱" + fmt($json["pyth-network"].php, 4) + " (" +
      Number($json["pyth-network"].php_24h_change).toFixed(2) + "% 24h)",
    "",
    "PORTFOLIO P/L (PHP) \n",
    ...results,
    "Total: value ₱" + fmt(totalValue) + "\n💸cost ₱" + fmt(totalCost) +
      "\n" + totalStatus + " ₱" + fmt(Math.abs(totalPnl)) +
      " (" + totalPercent.toFixed(2) + "%)"
  ].join("\n");
})() }}