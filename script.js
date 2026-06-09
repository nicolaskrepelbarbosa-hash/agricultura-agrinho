// CONTADORES ANIMADOS

function animateCounter(id, start, end, duration){

  let element = document.getElementById(id);

  let current = start;

  let increment = end > start ? 1 : -1;

  let range = end - start;

  let step = Math.abs(Math.floor(duration / range));

  let timer = setInterval(() => {

    current += increment;

    element.textContent = current;

    if(current === end){
      clearInterval(timer);
    }

  }, step);
}

animateCounter("hectares", 0, 8500, 2000);
animateCounter("clientes", 0, 1200, 2500);
animateCounter("producao", 0, 98, 3000);

// GRÁFICO

const ctx = document.getElementById("graficoAgro");

new Chart(ctx, {

  type: "line",

  data: {

    labels: [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun"
    ],

    datasets: [{

      label: "Produção Agrícola",

      data: [
        120,
        300,
        450,
        600,
        800,
        1000
      ],

      borderColor: "#00ff88",

      backgroundColor: "rgba(0,255,136,0.1)",

      borderWidth: 4,

      fill: true,

      tension: 0.4

    }]
  },

  options: {

    responsive: true,

    plugins: {

      legend: {

        labels: {
          color: "#fff"
        }
      }
    },

    scales: {

      y: {

        ticks: {
          color: "#fff"
        }
      },

      x: {

        ticks: {
          color: "#fff"
        }
      }
    }
  }
});

// EFEITO NAVBAR

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.background = "rgba(0,0,0,0.7)";

  }else{

    navbar.style.background = "rgba(0,0,0,0.25)";
  }

});
