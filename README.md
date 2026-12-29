# Những bối cảnh tĩnh lặng

Mười bối cảnh đứng yên như tranh, chỉ chuyển động khi bạn rê chuột hoặc chạm vào, rồi tự lặng lại. Bấm "Bật tiếng" để nghe tiếng nước, gió, chuông, dế...

Xem trang: https://vnbeestack.github.io/tinh-lang/

Hồ sớm, Rừng thu, Đồi bồ công anh, Đêm đom đóm, Phố đèn lồng, Cửa sổ mưa, Biển đêm phát sáng, Vườn đào Tết, Bầu trời sao, Đồng oải hương.

Mở thẳng một cảnh bằng địa chỉ, ví dụ `#rung-thu`, `#den-long`, `#troi-sao`.

## Sửa trang

Mã nguồn nằm trong `nguon/`. Sửa xong chạy:

    python3 nguon/build.py

Lệnh này ghép mọi thứ thành một file `index.html`, mở bằng trình duyệt là chạy.

## Đưa lên mạng

Mỗi lần đẩy lên nhánh `main`, `.github/workflows/deploy.yml` tự ghép và cập nhật GitHub Pages.

## Công nghệ

HTML, Canvas 2D, WebGL, Web Audio và JavaScript thuần. Toàn bộ hình và tiếng tạo bằng code, không dùng ảnh, file nhạc hay thư viện ngoài.
