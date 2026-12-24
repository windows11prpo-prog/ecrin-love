exports.handler = async function (event) {
  // Yalnızca POST isteklerini kabul et.
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ success: false, message: "Method not allowed" })
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const cevap = String(data.cevap || "").trim().toUpperCase();

    // Beklenen yanıtlar dışındaki değerleri kabul etme.
    if (!["EVET", "HAYIR"].includes(cevap)) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ success: false, message: "Geçersiz cevap" })
      };
    }

    const tarih = new Date().toLocaleString("tr-TR", {
      timeZone: "Europe/Istanbul"
    });

    // Bu kayıtları Netlify > Functions > cevap > Logs bölümünde görebilirsin.
    console.log("----------------------------------------");
    console.log("💌 ECRİN'DEN CEVAP");
    console.log("💗 CEVAP: " + cevap);
    console.log("🕒 TARİH: " + tarih);
    if (cevap === "EVET") {
      console.log("💚 ECRİN EVET DEDİ! 💚");
    } else {
      console.log("💔 ECRİN HAYIR DEDİ...");
    }
    console.log("----------------------------------------");

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ success: true })
    };
  } catch (error) {
    console.error("Cevap işlenirken hata oluştu:", error);
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ success: false, message: "Geçersiz istek" })
    };
  }
};
