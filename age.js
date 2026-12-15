function verify(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('ano')
    var res = document.getElementById('res')
    if(fano.value.length == 0 || Number(fano.value) > ano){
        window.alert('invalid information')
    } else {
        var fgender = document.getElementsByName('gender')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id','foto')
        img.setAttribute('width','470px')
        img.setAttribute('height','470px')
        if(fgender[0].checked){
            genero = 'male'
            if(idade >= 0 && idade < 11){
                //child
                img.setAttribute('src','assets/childm.jpg')
            }else if(idade >= 11 && idade < 21){
                //young man
                img.setAttribute('src','assets/youngman.jpg')
            }else if(idade >= 21 && idade < 50){
                //adult
                img.setAttribute('src','assets/adultm.jpg')
            }else {
                //old man
                img.setAttribute('src','assets/oldm.jpg')
            }
        }else if(fgender[1].checked){
            genero = 'female'
            if(idade >= 0 && idade < 11){
                //child
                img.setAttribute('src','assets/childf.jpg')
            }else if(idade >= 11 && idade < 21){
                //young woman
                img.setAttribute('src','assets/youngwoman.jpg')
            }else if(idade >= 21 && idade < 50){
                //adult
                img.setAttribute('src','assets/adultf.jpg')
            }else {
                //old woman
                img.setAttribute('src','assets/oldw.jpg')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `you are ${genero} and ${idade} years old<br><br>`
        res.appendChild(img)
    }
}