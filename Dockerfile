# 1. Sử dụng image Node.js phiên bản nhẹ (alpine) làm nền tảng
FROM node:20-alpine

# 2. Đặt thư mục làm việc mặc định bên trong container
WORKDIR /app

# 3. Sao chép file package.json và package-lock.json (nếu có) vào container
COPY package*.json ./

# 4. Cài đặt các thư viện (dependencies)
RUN npm install

# 5. Sao chép toàn bộ mã nguồn dự án vào container
COPY . .

# 6. Build ứng dụng Next.js để sẵn sàng chạy production
RUN npm run build

# 7. Thông báo cho Docker biết container sẽ lắng nghe ở port 3000
EXPOSE 3000

# 8. Lệnh mặc định để khởi chạy ứng dụng khi container bắt đầu
CMD ["npm", "start"]