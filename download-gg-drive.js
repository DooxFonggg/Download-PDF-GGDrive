//note: kéo load hết trang drive
// Tạo Trusted Types policy (chỉ cần 1 lần)
const policy = trustedTypes.createPolicy('jspdf-policy', {
    createScriptURL: (url) => url
});

let jspdf = document.createElement("script");

jspdf.onload = function () {

    let pdf = new jsPDF();
    let elements = document.getElementsByTagName("img");

    for (let i = 0; i < elements.length; i++) {
        let img = elements[i];

        if (!img.src || !img.src.startsWith("blob:")) continue;

        let can = document.createElement('canvas');
        let con = can.getContext('2d');

        can.width = img.naturalWidth || img.width;
        can.height = img.naturalHeight || img.height;

        con.drawImage(img, 0, 0);

        let imgData = can.toDataURL("image/jpeg", 1.0);
        pdf.addImage(imgData, 'JPEG', 0, 0);
        pdf.addPage();
    }

    pdf.save(document.title.split('.pdf - ')[0] + ".pdf");
};

// ✅ GÁN TrustedScriptURL
jspdf.src = policy.createScriptURL(
    'https://gdrive.vip/wp-content/uploads/2020/jspdf.debug.js'
);

document.body.appendChild(jspdf);
