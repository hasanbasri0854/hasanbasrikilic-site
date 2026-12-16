const yerler = {
  1: "Pablo Bey — Geyve / Sakarya", 2: "Muhlama — Trabzon", 3: "Sapanca Gölü", 4: "Sapanca Gölü",
  5: "Karşıköy (Ğeba) Baraj Altında Kalan Cami Minaresi — Borçka / Artvin", 6: "Sapanca Gölü",
  7: "Trabzon", 8: "Papatyalar Arasında Tekir Dostumuz", 9: "Çaylı Köyü — Borçka / Artvin",
  10: "Borçka Güreşen Yolu", 11: "Sapanca Arcadia", 12: "İğneada / Kırklareli",
  13: "İğneada / Kırklareli", 14: "Dereköy - İğneada Yolu", 15: "İğneada Liman",
  16: "Sapanca Arcadia", 17: "Çaylı Köyü / Borçka", 18: "Hindistan", 19: "Hindistan Taç Mahal",
  20: "Hindistan", 21: "Hindistan", 22: "Hindistan", 23: "Sapanca Gölü", 24: "Sapanca Arcadia",
  25: "Çaylı Köyü Baba Ocağı", 26: "Çaylı Köyü / Borçka",
  27: "Artvin Merkez — Dünyanın En Büyük Atatürk Heykeli", 28: "Karagöl / Borçka / Artvin",
  29: "İshakpaşa Sarayı / Doğubayazıt / Ağrı", 30: "Deliklikaya / Murgul / Artvin",
  31: "Bahar Papatyaları — Çaylı Köyü", 32: "Sapanca Gölü", 33: "Çaylı Köyü / Borçka",
  34: "Çığla - İçkale / Borçka", 35: "Borçka", 36: "Karagöl / Borçka", 38: "Artvin",
  39: "Artvin", 40: "Sapanca Gölü", 41: "Karagöl / Borçka", 42: "Karagöl / Borçka",
  43: "Sapanca Gölü", 44: "Karagöl / Borçka / Artvin", 45: "Hopa / Artvin",
  46: "Aslıbey Konağı Butik Otel / Sapanca", 47: "Aslıbey Konağı Butik Otel / Sapanca",
  48: "Hopa / Artvin", 49: "Hopa / Artvin", 50: "Fındık Kırma Değirmeni — Borçka / Artvin",
  51: "Murgul / Artvin", 52: "Arcadia Sapanca", 53: "Arcadia Sapanca", 54: "Arcadia Sapanca",
  55: "Arcadia Sapanca", 56: "Güreşen Yolu / Borçka", 57: "Karagöl / Borçka",
  58: "Çaylı Köyü / Borçka", 59: "Çaylı Köyü / Borçka", 60: "Çaylı Köyü / Borçka",
  61: "Ergün & Nalan / İstanbul", 62: "Sapanca / Sakarya", 63: "Arcadia Sapanca",
  64: "Arcadia Sapanca", 65: "Şenol Güneş Kompleksi / Trabzon", 66: "Sapanca", 67: "Sapanca",
  68: "Sapanca", 69: "Karagöl / Borçka", 70: "Sapanca", 71: "Çaylı Köyü / Borçka"
};

let html = "";
for (let i = 1; i <= 71; i++) {
  if (i === 37) continue;
  const uzanti = (i <= 4) ? "jpg" : "jpeg";
  const not = yerler[i] || "";
  html += `<figure style="margin:0 0 28px 0;text-align:center"><img src="foto${i}.${uzanti}" alt="${not}" style="width:100%;max-height:480px;object-fit:contain;background:#f4f1ea;border-radius:8px;border:1px solid #e6e0d6"><figcaption style="font-size:0.9rem;color:#6e6a64;font-style:italic;margin-top:8px">${not}</figcaption></figure>`;
}
document.getElementById('galeriAlani').innerHTML = html;

