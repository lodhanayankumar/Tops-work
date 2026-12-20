const formatRupees = amount => "₹"+amount.toLocaleString("en-IN");
console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));