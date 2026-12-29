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

HTML, Canvas 2D, WebGL, Web Audio và JavaScript thuần. Toàn bộ hình vẽ bằng code, không dùng ảnh hay thư viện ngoài.

## Đếm lượt xem

Điền mã [GoatCounter](https://www.goatcounter.com) vào `MA` trong `nguon/dem.js`. Mở trang với `?toi` để trình duyệt đó không bị đếm, `?dem` để đếm lại.

## Âm thanh

Các bản thu trong `tieng/` được cắt, lọc và nối vòng từ bộ âm thanh của dự án [Moodist](https://github.com/remvze/moodist). Theo ghi chú của dự án đó, âm thanh thuộc [Pixabay Content License](https://pixabay.com/service/license-summary/) hoặc [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Đừng tách riêng các file này để phát hành lại.

Trình duyệt chỉ tải được âm thanh khi trang chạy trên web, không phải khi mở file trực tiếp. Muốn thử trên máy: `python3 -m http.server` rồi mở `localhost:8000`.
