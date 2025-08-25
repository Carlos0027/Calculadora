const express = require('express'); 
const app = express();
const PORT = 2000;

app.get('/', (req, res) => {
    res.send(
        "Ejemplos:<br>" +"1. suma <br>" +"2. resta <br>" +"3. multiplicacion <br>" +"4. division"
    );
});

app.get('/1/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    res.send("El resultado de la suma es:" + (a + b));
});

app.get('/2/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    res.send("El resultado de la resta es:" + (a - b));
});

app.get('/3/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    res.send("El resultado de la multiplicacion es:" + (a * b));
});

app.get('/4/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    res.send(b === 0 ? "No se puede dividir entre 0" : "El resultado de la division es:" + (a / b));
});

app.listen(PORT, () => {
    console.log("Servidor en http://localhost:" + PORT);
});
