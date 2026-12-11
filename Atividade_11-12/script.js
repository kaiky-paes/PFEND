class Despesa {
    constructor(year, mouth, day, type, description, value) {
        this.year = year;
        this.mouth = mouth;
        this.day = day;
        this.type = type;
        this.description = description;
        this.value = value;
    }
}

function createDespesa() {

    let year = document.getElementById('year');
    let mouth = document.getElementById('mouth');
    let day = document.getElementById('day');
    let type = document.getElementById('type');
    let description = document.getElementById('description');
    let value = document.getElementById('value');

    let despesa = new Despesa(
        year.value,
        month.value,
        day.value,
        type.value,
        description.value,
        value.value
    );

    show() {
        let text = "Data " + this.day + "/" + this.mouth + "/" + this.year;
    }
}

function gravar(d) {
    localStorage.getItem(id, JSON.stringify(d));
}

class Database {
    constructor() {
        let id = localStorage.getItem('id');

        if (id == null) {
            localStorage.setItem('id', 0);
        }
    }

    getNext() {
        let nextId = localStorage.getItem('id');
        return parseInt(nextId) + 1;
    }
}