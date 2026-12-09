import qrcode
from PIL import Image

url = "https://ctsj-platform.web.app/"

qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=20,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)

img = qr.make_image(fill_color="black", back_color="white").convert("RGB")
filename = "ctsj-platform-qr.png"
img.save(filename)
print("Saved:", filename, img.size)