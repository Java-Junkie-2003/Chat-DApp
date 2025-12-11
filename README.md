# 🔵 Web3 ChatApp — On-chain Messaging (Solidity + React + Ethers.js)

Web3 ChatApp là ứng dụng chat on-chain 1–1, sử dụng:
- **Smart Contract Solidity** (đã triển khai trên Testnet)
- **ReactJS + Ethers.js v6**
- **MetaMask** làm ví kết nối blockchain

Ứng dụng hỗ trợ:
- Đăng ký tài khoản (on-chain)
- Thêm bạn bè
- Chat 1–1 (tin nhắn lưu trực tiếp vào blockchain)

---

# 🚀 1. Cài đặt MetaMask

1. Truy cập trang chính thức:  
   👉 https://metamask.io/

2. Cài extension MetaMask lên Chrome / Brave / Edge

3. Tạo ví mới hoặc import ví bằng seed phrase.

⚠️ *Không chia sẻ seed phrase với bất kỳ ai.*

---

# 🌐 2. Chuyển MetaMask sang mạng Testnet

Ứng dụng chạy trên testnet (ví dụ: **Sepolia** hoặc **Goerli**).

1. Mở MetaMask  
2. Ở góc trên → chọn **“Show test networks”**  
3. Chọn mạng **Sepolia Testnet**

Nếu dùng extension metamask trên google: 
1. Ở góc trên bên phải chọn biểu tượng menu sau đó chọn mạng:
[![](./images/image1.png)]
2. Bật hiển thị các mạng testnet lên sau đó chọn mạng sepolia bằng cách nhấn vào biểu tượng 3 chấm:
[![](./images/image2.png)]
3. Có thể cấu hình mạng hoặc để default sau đó lưu: 
[![](./images/image3.png)]
---

# 💧 3. Nhận ETH từ Faucet

Do gửi tin nhắn là một giao dịch blockchain, bạn cần test ETH.

Faucet Sepolia (chọn 1 trong các nguồn):

- https://sepoliafaucet.com/
- https://faucet.quicknode.com/
- https://alchemy.com/faucets/ethereum-sepolia
- https://cloud.google.com/application/web3/faucet/ethereum/sepolia

1. Dán địa chỉ ví của bạn cách lấy địa chỉ ví:
[![](./images/image4.png)]
2. Nhấn **Send** và chờ nhận ETH

---

# 🛠️ 4. Clone Project & Cài đặt

```sh
git clone <repo-url>
cd chat-dapp
npm install
npm run dev
```

---

# 🧪 5. Test Demo App Chat

Sau khi chạy `npm run dev`, ứng dụng sẽ mở tại `http://localhost:5173`

## 5.1. Kết nối ví MetaMask

1. Mở app tại `http://localhost:5173`
2. Nhấn nút **"Connect Wallet"** ở góc trên bên phải sidebar
3. MetaMask sẽ popup → chọn tài khoản và nhấn **Connect**
4. Địa chỉ ví của bạn sẽ hiển thị ở sidebar

⚠️ **Lưu ý**: Đảm bảo MetaMask đang kết nối mạng **Sepolia Testnet** và có đủ ETH test.

---

## 5.2. Tạo tài khoản (Create Account)

Nếu lần đầu sử dụng ví này:

1. Ứng dụng sẽ tự động hiển thị form **"Create Account"**
2. Nhập **username** của bạn (ví dụ: `Alice`)
3. Nhấn **"Register"**
4. MetaMask popup → **Confirm** giao dịch
5. Chờ transaction được xác nhận trên blockchain (~15-30 giây)
6. Sau khi thành công, bạn sẽ thấy giao diện chat chính

---

## 5.3. Thêm bạn bè (Add Friend)

Để chat được với ai đó, cần thêm họ làm bạn:

1. Ở sidebar bên trái, kéo xuống phần **"Add Friend"**
2. Nhập:
   - **Friend address**: Địa chỉ ví Ethereum của bạn bè (ví dụ: `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`)
   - **Friend name**: Tên hiển thị (ví dụ: `Bob`)
3. Nhấn **"Add Friend"**
4. MetaMask popup → **Confirm** giao dịch
5. Sau khi transaction thành công, bạn sẽ thấy tên bạn bè xuất hiện trong **Friend List**

⚠️ **Điều kiện**: Địa chỉ bạn bè phải đã đăng ký tài khoản trên hệ thống (đã gọi `createAccount`)

---

## 5.4. Chat 1-1

1. Trong **Friend List**, click vào tên bạn bè bạn muốn chat
2. Cửa sổ chat ở giữa sẽ hiển thị:
   - Tên và địa chỉ của bạn bè
   - Lịch sử tin nhắn (nếu có)
3. Nhập tin nhắn vào ô input phía dưới
4. Nhấn **"Send"**
5. MetaMask popup → **Confirm** giao dịch (mỗi tin nhắn là 1 transaction)
6. Sau ~15-30 giây, tin nhắn sẽ xuất hiện trong cửa sổ chat

---

## 5.5. Test với 2 tài khoản

Để test đầy đủ chức năng chat 2 chiều:

### Cách 1: Dùng 2 trình duyệt khác nhau

1. **Trình duyệt 1** (Chrome):
   - MetaMask đăng nhập tài khoản A
   - Tạo tài khoản với tên `Alice`
   
2. **Trình duyệt 2** (Edge/Brave):
   - Cài MetaMask mới
   - Import tài khoản B khác (hoặc tạo mới)
   - Tạo tài khoản với tên `Bob`

3. **Alice** thêm địa chỉ của **Bob** làm bạn
4. **Bob** thêm địa chỉ của **Alice** làm bạn
5. Cả hai có thể chat qua lại

### Cách 2: Dùng 1 trình duyệt, switch account trong MetaMask

1. Mở MetaMask → chọn account dropdown → **Add account** hoặc **Import account**
2. Tạo/Import tài khoản thứ 2
3. Mỗi lần muốn đổi tài khoản:
   - Click biểu tượng tài khoản trong MetaMask
   - Chọn tài khoản khác
   - Reload trang web
4. Lặp lại quy trình: Tạo account → Add friend → Chat

---

## 5.6. Kiểm tra transaction trên Blockchain Explorer

Mỗi hành động (register, add friend, send message) đều là transaction on-chain:

1. Sau khi confirm transaction trong MetaMask, copy **Transaction Hash**
2. Truy cập: https://sepolia.etherscan.io/
3. Paste transaction hash vào ô tìm kiếm
4. Bạn sẽ thấy:
   - **Status**: Success/Failed
   - **From**: Địa chỉ ví của bạn
   - **To**: Địa chỉ smart contract
   - **Gas Used**: Chi phí gas đã trả
   - **Input Data**: Dữ liệu gọi hàm contract (createAccount, addFriend, sendMessage...)

---

# 📌 6. Các lỗi thường gặp

## ❌ "User not registered"
- **Nguyên nhân**: Địa chỉ bạn bè chưa tạo tài khoản
- **Giải pháp**: Yêu cầu bạn bè chạy `createAccount` trước

## ❌ "These users are already friends"
- **Nguyên nhân**: Đã add friend rồi
- **Giải pháp**: Không cần add lại

## ❌ "Insufficient funds"
- **Nguyên nhân**: Ví không đủ ETH test
- **Giải pháp**: Nhận thêm ETH từ faucet (mục 3)

## ❌ MetaMask popup không hiện
- **Nguyên nhân**: Extension bị chặn hoặc chưa unlock
- **Giải pháp**: Mở MetaMask, nhập password, thử lại

## ❌ Transaction failed
- **Nguyên nhân**: Gas limit không đủ hoặc lỗi logic contract
- **Giải pháp**: Xem chi tiết lỗi trên Etherscan, tăng gas limit trong MetaMask

---

# 🎥 7. Demo Flow hoàn chỉnh

**Kịch bản**: Alice và Bob chat với nhau

1. ✅ Alice: Connect wallet → Create account (`Alice`)
2. ✅ Bob: Connect wallet → Create account (`Bob`)
3. ✅ Alice: Add friend (Bob's address, `Bob`)
4. ✅ Bob: Add friend (Alice's address, `Alice`)
5. ✅ Alice: Select Bob → Send message "Hi Bob!"
6. ✅ Bob: Reload → Select Alice → Thấy "Hi Bob!" → Reply "Hello Alice!"
7. ✅ Alice: Reload → Thấy reply từ Bob

⚠️ **Lưu ý**: Mỗi lần gửi tin nhắn cần confirm transaction và đợi blockchain confirm. Tin nhắn không realtime như chat app thông thường.

---
