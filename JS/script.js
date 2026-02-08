 const app = Vue.createApp({
  data() {
    return {
      presupuesto: 500,
      busqueda: '',
      soloDisponibles: false,

      heroes: [{nombre: 'Spider-Man', costo: 300, disponible: true, misiones: 95},
        {nombre: 'Iron Man', costo:600, disponible:true, misiones:120},
        {nombre: 'Thor', costo:400, disponible:true, misiones:110},
        {nombre: 'Hulk', costo:800, disponible:false, misiones:150},
        {nombre: 'Batman', costo:700, disponible:true, misiones:130}],
      seleccionados: []
    }
  },
  computed: {
    heroesPorNombre() {
      return this.heroes.filter(h =>
        h.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
      )
    },
    heroesPorPresupuesto() {
      return this.heroesPorNombre.filter(
        h => h.costo <= this.presupuesto
      )
    },
    heroesDisponibles() {
      return this.soloDisponibles
        ? this.heroesPorPresupuesto.filter(h => h.disponible)
        : this.heroesPorPresupuesto
    },
    heroesFiltrados() {
      return [...this.heroesDisponibles].sort(
        (a, b) => b.misiones - a.misiones
      )
    }
  },
  methods: {
    seleccionarHeroe(heroe) {
      if (!this.seleccionados.includes(heroe)) {
        this.seleccionados.push(heroe)
      }
    },
    paraImprimir() {
      localStorage.setItem('heroesContrato', JSON.stringify(this.seleccionados)
      )
      window.location.href = 'imprimir.html'
    }
  }
})

app.mount('#app')
