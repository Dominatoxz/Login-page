const errorMsg = document.getElementById('error-msg');
const btnEmail = document.getElementById('btn-email');
const inputEmail = document.getElementById('email-input');

function validarEmail(email) {
  const molde = /\S+@\S+\.\S+/;
  return molde.test(email);

}

function resetarErro(){
    errorMsg.style.display = 'none';
    inputEmail.style.outline = 'none';
}

inputEmail.addEventListener('input', () => {
    resetarErro()
})

btnEmail.addEventListener('click', () => {
        const valorEmail = inputEmail.value;

        if (validarEmail(valorEmail)){
            alert("Email válido!")
            errorMsg.style.display = 'none';
            inputEmail.style.outline = 'none';
        } else {
            errorMsg.style.display = 'block';
            inputEmail.style.outline = '2px solid #E17052';
        };

    }

)
