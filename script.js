function calculate(operator) {
    // Giriş değerlerini alıyoruz
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const resultField = document.getElementById('result');

    // Giriş doğrulama (Sayı girilip girilmediğini kontrol etme)
    if (isNaN(n1) || isNaN(n2)) {
        alert("Lütfen her iki alana da geçerli bir sayı giriniz!");
        return;
    }

    let result;

    // İşlem seçimi
    switch (operator) {
        case '+':
            result = n1 + n2;
            break;
        case '-':
            result = n1 - n2;
            break;
        case '*':
            result = n1 * n2;
            break;
        case '/':
            // Sıfıra bölme kontrolü
            if (n2 === 0) {
                alert("Bir sayı 0'a bölünemez!");
                return;
            }
            result = n1 / n2;
            break;
        default:
            return;
    }

    // Sonucu görsel olarak ekrana yansıtma [cite: 18]
    resultField.value = result;
}