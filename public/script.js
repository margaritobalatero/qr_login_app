fetch("/api/generate")
  .then(res => res.json())
  .then(data => {
    document.getElementById("qrImage").src = data.qrDataUrl;
  })
  .catch(err => {
    document.getElementById("status").textContent = "Error generating QR code.";
    console.error(err);
  });
