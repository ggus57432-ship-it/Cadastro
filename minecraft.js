function fala_doido() {
    const dados={
        nome:document.getElementById("pele").value,
        idade:document.getElementById("28").value,
        curso:document.getElementById("curso").value,
    };

    fetch("https://script.google.com/macros/s/AKfycbwaAa9XTggoBaZxx3fTVlUpEPmhKmK3wll3_N1R5OUdAB1GrNlQstjJkSZpNTmEDWVf/exec",{
        method: "post",
        body:JSON.stringify(dados)
    })
  .then(res => res.text()) 
  .then(resposta =>{
    alert("dados enviado com falta")
    console.log(resposta)
  });

}