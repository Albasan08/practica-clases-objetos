/**
 * @param {String} / titulo - Título del libro
 * @param {String} / autor - Autor del libro
 * @param {Number} / isb - Nº de identificación del libro
 * @param {Boolean} / prestado - Conocer el estado del libro (disponible o no)
 * @param {Function} / prestar - Para saber si un libro está disponible para prestar o no
 * @param {Function} / devolver - Para saber si un libro está pediente de devolver
 * @param {Function} / getEstado - Para conocer el estado del libro (prestado o devuelto)
 */
class Libro {
    constructor(titulo, autor, isbn, _prestado) {
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this._prestado = false;
    }
    prestar = function () {
        this._prestado = true;
        console.log("Libro disponible, cógelo")
    }
    devolver = function () {
        this._prestado = false; // Porque sino colapsa, no hace bien la entrada a las funciones, sino que enseña la función en sí
        console.log("Libro no disponible, llegas tarde")
    }
    getEstado = function(chivato) {
        if (chivato === true) {
            return this.prestar();
        } else {
            return this.devolver();
        }
    }
}

const libro1 = new Libro("Los Juegos del Hambre", "Suzanne Collins", 1111111);
const libro2 = new Libro("Harry Potter", "J.K Rowling", 222222);


/**
 * @param {String} / nombre - nombre de la biblioteca
 * @param {Array} / libros - array donde se almacenan los libros
 * @param {Function} / agregarLibro - Función para añadir un nuevo libro al array
 * @param {Funcion} / buscarPorISBN - Función para buscar libros en el array por ISBN
 * @param {Function} / prestarLibros - Función que develve si un libro está para prestar o no
 * @param {Function} / devolverLibro - Función que te devuelve que el libro no está disponible
 * @param {Function} / mostrarLibros - Función que te muestra el número de libros que hay en el array
 */
class Biblioteca {
    constructor(nombre, libros) {
        this.nombre = nombre;
        this.libros = [] // Guardar las objetos en un array
    }
    agregarLibro = function(libro) {
        return this.libros.push(libro);
    } 
    buscarPorISBN = function(isbn) {
        const libroABuscar = this.libros.find(libro => libro.isbn === isbn) // Devuelve el primer elemento de un array que cumple esa condición
       if (libroABuscar) { 
            return "Genial, libro encontrado"
        } else {
            return "Este libro no existe"
        }
    }
    prestarLibro = function(isbn) {
        const libroAPrestar = this.libros.find(libro => libro.isbn === isbn)
        if (libroAPrestar) {
            return "El libro existe y puede ser prestado";
        } else {
            return this.devolverLibro(isbn); // Si no está disponible para prestar, está pendiente de devolver
        }
    }
    devolverLibro = function(isbn) {
        return "El libro está pendiente para devolver";
    }
    mostrarLibros = function() {
        return this.libros;
    }
}; 

const biblio = new Biblioteca("New York Biblioteca Central");
const libro3 = new Libro("1984", "George Orwell", 12345);
console.log(biblio.agregarLibro(libro3));
console.log(biblio.libros);
console.log(biblio.buscarPorISBN(12345))
console.log(biblio.prestarLibro(1234))
console.log(biblio.mostrarLibros());



