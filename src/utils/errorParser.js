export function parseEthersError(e) {
  if (!e) return "Unknown error";

  if (e.code === "ACTION_REJECTED") {
    return "Bạn đã từ chối giao dịch trên MetaMask";
  }

  if (e.code === "INSUFFICIENT_FUNDS") {
    return "Ví của bạn không đủ ETH để thực hiện giao dịch";
  }

  if (e.reason) {
    return e.reason;
  }

  if (e.error?.data?.message) {
    return e.error.data.message.replace("execution reverted: ", "");
  }

  return e.message || "Đã xảy ra lỗi";
}
