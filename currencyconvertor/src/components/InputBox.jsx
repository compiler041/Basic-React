export default function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
}) {
  return (
    <div className="bg-white rounded-lg p-3 flex justify-between items-end">
      <div className="flex flex-col">
        <label className="text-gray-500 text-sm mb-1">{label}</label>
        <input
          type="number"
          className="bg-transparent outline-none"
          value={amount}
          disabled={amountDisable}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>
      <div className="flex flex-col items-end">
        <span className="text-gray-500 text-sm mb-1">Currency</span>
        <select
          className="bg-transparent outline-none"
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
        >
          {currencyOptions.map((cur) => (
            <option key={cur} value={cur}>
              {cur.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
