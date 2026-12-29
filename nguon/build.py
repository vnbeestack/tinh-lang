"""Ghép các file trong nguon/ thành index.html ở thư mục gốc. Chạy: python3 nguon/build.py"""
import json, pathlib
N = pathlib.Path(__file__).parent
doc = lambda f: (N / f).read_text(encoding='utf8')
ho = json.dumps(doc('ho.html'), ensure_ascii=False).replace('</', '<\\/')
js = '\n'.join(doc(f + '.js') for f in ['core', 'vat', 'rung', 'doi', 'dom', 'pho', 'mua', 'gan', 'moi1', 'moi2', 'dem', 'amthanh'])
js += '\n/* Cảnh hồ nước: trang riêng, chạy trong khung */\nconst HO_NUOC = ' + ho + ';\n' + doc('main.js')
(N.parent / 'index.html').write_text(doc('shell.html').replace('/*JS*/', js), encoding='utf8')
