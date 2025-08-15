const express = require('express'); 
const app = express();
const PORT = 2000;

const saludo = "Hola mundo"

app.get('/saludo', (req, res) => {
    res.send(saludo);
});

app.get('/', (req, res) => {
    res.send('calculadora' + (" ") + ("hola"));
});


app.get('/suma', (req, res) => {
    const suma = 6 + 3;
    res.send('El resultado de la suma es: ' + suma);
    

}); 
app.get('/resta', (req, res) => {
    const resta = 6 - 3;
    res.send('El resultado de la resta es: ' + resta);
    
});
app.get('/multiplicacion', (req, res) => {
    const multiplicacion = 6 * 3;
    res.send('El resultado de la multiplicacion es: ' + multiplicacion);
    
});
app.get('/division', (req, res) => {
    const division = 6 / 3;
    res.send('El resultado de la division es: ' + division);
});



app.listen(PORT, () => {
    console.log(`Servidor de calculadora en http://localhost:${PORT}`);
});