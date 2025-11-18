function createBook(title, author, pages) {
    return {
        title,
        author,
        pages,
        read() {

            console.log('Czytam książkę');

        },
        displayInfo(){
            console.log(`Tytul:${this.title}`);
            console.log(`Autor:${this.author}`);
            console.log(`Liczba stron:${this.pages}`);
        }

    };

}

const book1= createBook('Pan Tadeusz', 'Adam Mickiewicz', 487);
const book2 = createBook("Orły nad europa",'Adam Zamoyski',370);
book1.displayInfo();
book2.displayInfo();
book1.read();

//Literał obiektowy jest trudniejszy, latwiej w nim o blad, ciezszy do czytania,jest dluzszy