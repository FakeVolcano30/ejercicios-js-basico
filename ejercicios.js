const name = 'Jose'
const apellido = 'Estay'
console.log(name + ' ' + apellido)

let x = 5
x += 5 * 3
console.log(x)

const comidaFavorita = 'Lasaña'
console.log('Mi comida favorita es ' + comidaFavorita)

const d = 10
const b = 3
console.log(d + b)
console.log(d - b)
console.log(d * b)
console.log(d % b)

const a = '10'
const c = 3
console.log(a + c)
console.log(a - c)
console.log(a * c)
console.log(a % c)

const edad = 25
if (edad > 10) {
  console.log('Es mayor a 10')
} if (edad < 18) {
  console.log('Es menor a 18')
}

const number = 8
console.log(edad > 5 && edad < 10)

const nota = 6
console.log(nota === 7)

const temperatura = 25
console.log(temperatura >= 30)

const numero1 = 10
const numero2 = 5
if (numero1 === numero2) {
  console.log('son iguales ')
} if (numero1 !== numero2) {
  console.log('Uno es mayor que el otro')
}

const edad1 = 17
const tienePermiso = true
if (edad1 >= 18 || tienePermiso) {
  console.log('Puede conducir')
}

const usuario = 'admin'
const password = '1234'
if (usuario === 'admin' && password === '1234') {
  console.log('Acceso concedido')
}
