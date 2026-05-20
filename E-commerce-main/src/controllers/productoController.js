const productosService = require('../services/productsService');

const listarProductos = (req, res) => {
  const productos = productosService.getAll();
  res.render('productos/lista', { productos });
};

const verDetalle = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send('ID inválido');
  }

  const producto = productosService.getById(id);

  if (!producto) {
    return res.status(404).render('404');
  }

  const relacionados = productosService.getAll()
    .filter(p => p.categoria === producto.categoria && p.id !== producto.id)
    .slice(0, 4);

  res.render('productos/detalle', { producto, relacionados });
};

module.exports = { listarProductos, verDetalle };