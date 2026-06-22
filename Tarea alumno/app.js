// ACÁ VA LA ESTUDIANTE //

class alumno {
    constructor(nombre, edad, carrera) {
        this.nombre = nombre
        this.edad = edad
        this.carrera = carrera;
    }

    MostrarInfo() { console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`); }
};

const estudianteUSACH = new alumno (
    "Juanita Pérez", 21, "Ingeniería Mecánica"
);

estudianteUSACH.MostrarInfo();

//ACÁ VAMOS CON LA BANDA//

class BandaMusical {
    constructor(nombre, genero, integrantes, discos) {
        this.nombre = nombre
        this.genero = genero
        this.integrantes = integrantes
        this.discos = discos;
    }

    MostrarInfo() {
        console.log(`Banda: ${this.nombre}, Género: ${this.genero}, Integrantes: ${this.integrantes}`);
    }

    listarDiscos() {
        console.log("Discos:", this.discos.join(", "));
    }
};

const Scorpions = new BandaMusical(
    "Scorpions",
    "hard rock",
    ["Klaus Meine", "Rudolf Schenker", "Matthias Jabs"],
    ["Love at First Sting", "Crazy World"]
);

Scorpions.MostrarInfo();
Scorpions.listarDiscos();

//PERRITO//

class perro {
    constructor (nombre, raza, edad) {
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
    }
    MostrarInfo () {
        console.log (`nombre: ${this.nombre}, raza: ${this.raza}, edad: ${this.edad}`);}
    
    Ladrar () {
        console.log ("¡Guau, guau!");
        }
    }

const Laika = new perro (
    "Laikatrosky", "Kiltra", "3"
);

Laika.MostrarInfo();
Laika.Ladrar();



