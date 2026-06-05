// Parol hissesi
{
    code = "";
    const correctCode = "2012";
    let lockScreen = true;

    function pinCode(x) {
        if (lockScreen) {
            if (code.length >= correctCode.length - 1) {
                code += x;
                console.log(code)

                if (code == correctCode) {
                    // Kodu Duz olduqda
                    lockScreen = false;


                    setTimeout(() => {
                        code = "";
                        lockSuccess();

                    }, 1000)

                    console.log('Kod duzdu')
                    document.querySelector('#lockscreen .pincodes').classList.add('succes')
                } else {
                    // Kod sehv olanda
                    console.error('Kod səhvdi pətələk')
                    document.querySelector('#lockscreen .pincodes').classList.add('invalid')

                    setTimeout(() => {
                        document.querySelectorAll('#lockscreen .pincodes .pincode').forEach((pincode) => { pincode.classList.remove('active') })
                        document.querySelector('#lockscreen .pincodes').classList.remove('invalid')
                        code = "";
                        window.location.href = "https://miro.medium.com/1*F79yInLiOH9pnXCfZXImOw.jpeg"

                    }, 1000)
                }
            } else {
                code += x;
                console.log(code)
            }

            console.log(code.length)
            for (i = 0; i < code.length; i++) {
                document.querySelectorAll('#lockscreen .pincodes .pincode')[i].classList.add('active')
            }
        }
    }

    function lockSuccess() {
        
    }
}