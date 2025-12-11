const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/empleados', (req, resp) => {

    const sql = 'SELECT * FROM empleados;'

    db.query(sql, (err, results) => {

        if(err){
            return resp.status(500).json({error: 'Error al obtener los datos del empleado'})
        } 

        return resp.json(results);

    });

});

app.post('/empleados', (req, resp) => {
    const {nombre, edad, pais, cargo, anios, cedula, ciudad, profesion} = req.body;

    const sql = 'INSERT INTO empleados (nombre, edad, pais, cargo, anios, cedula, ciudad, profesion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';

    db.query(sql, [nombre, edad, pais, cargo, anios,  cedula, ciudad, profesion], (err, results) => {
        
        if(err){
            return resp.status(500).json({error: 'Error al guardar los datos del empleado'});
        }

        return resp.json({
            message: 'Empleado guardado correctamente',
            id: results.insertId,
            nombre,
            edad,
            pais,
            cargo,
            anios,
            cedula,
            ciudad,
            profesion
        });

    });

});

app.put('/empleados/:id', (req, resp) => {

    const { id } = req.params;
    const {nombre, edad, pais, cargo, anios, cedula, ciudad, profesion} = req.body;

    const sql = 'UPDATE empleados SET nombre=?, edad=?, pais=?, cargo=?, anios=?,  cedula=?, ciudad=?, profesion=? WHERE id = ?;'

    db.query(sql, [nombre, edad, pais, cargo, anios,  cedula, ciudad, profesion, id], (err) => {

        if(err){
            return resp.status(500).json({error: 'Error al actualizar los datos del empleado'})
        } 

        return resp.json({
            message: 'Empleado actualizado correctamente'
        });

    });

});

app.delete('/empleados/:id', (req, resp) => {

    const { id } = req.params;

    const sql = 'DELETE FROM empleados WHERE id = ?'

    db.query(sql, [id], (err) => {

        if(err){
            return resp.status(500).json({error: 'Error al eliminar el empleado'})
        } 

        return resp.json({
            message: 'Empleado eliminado correctamente'
        });

    });

});

app.listen(3001, () => {
    console.log('Servidor del backend corriendo en el puerto 3001')
})


 