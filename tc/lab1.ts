// task1
interface User {
    id: number;
    name: string;
    email?: string;
    isActive: boolean;
}

function createUser(id: number, name: string, email?: string, isActive: boolean = true): User {
    return {
        id,
        name,
        email,
        isActive
    };
}

const user1 = createUser(1, "Сергей Свиридов", "sergey@mail.ru");
const user2 = createUser(2, "Анна Петрова", undefined, false);
const user3 = createUser(3, "Дмитрий Поломошнов");

console.log("Task1: Интерфейс User и функция createUser");
console.log("Сотрудник компании:", user1);
console.log("Уволенный сотрудник:", user2);
console.log("Новый сотрудник:", user3);

//task 2
type Genre = 'fiction' | 'non-fiction';

interface Book {
    title: string;
    author: string;
    year?: number;
    genre: Genre;
    rating?: number;
}

function createBook(book: Book): Book {
    return book;
}

const book1 = createBook({
    title: "Гарри Поттер и философский камень",
    author: "Дж.К. Роулинг",
    year: 1997,
    genre: "non-fiction",
    rating: 4.8
});

const book2 = createBook({
    title: "Преступление и наказание",
    author: "Федор Достоевский",
    genre: "fiction"
});

const book3 = createBook({
    title: "1984",
    author: "Джордж Оруэлл",
    year: 1949,
    genre: "fiction",
    rating: 4.8
});

console.log("Task 2: Интерфейс Book и функция createBook");
console.log("Фэнтези книга:", book1);
console.log("Исторический роман :", book2);
console.log("Классика:", book3);

//Task 3
function calculateArea(shape: 'circle', radius: number): number;
function calculateArea(shape: 'square', side: number): number;
function calculateArea(shape: 'triangle', base: number, height: number): number;
function calculateArea(shape: 'rectangle', width: number, height: number): number;
function calculateArea(shape: string, ...args: number[]): number {
    switch (shape) {
        case 'circle':
            return Math.PI * args[0] * args[0];
        case 'square':
            return args[0] * args[0];
        case 'triangle':
            return (args[0] * args[1]) / 2;
        case 'rectangle':
            return args[0] * args[1];
        default:
            throw new Error('Неподдерживаемая фигура');
    }
}

const triangleArea = calculateArea('triangle', 6, 8);
const rectangleArea = calculateArea('rectangle', 5, 10);
const circleArea2 = calculateArea('circle', 3);
const squareArea2 = calculateArea('square', 7);

console.log("task 3: Перегрузка функции calculateArea");
console.log(`Площадь треугольника (6x8): ${triangleArea}`);
console.log(`Площадь прямоугольника (5x10): ${rectangleArea}`);
console.log(`Площадь круга (радиус 3): ${circleArea2.toFixed(2)}`);
console.log(`Площадь квадрата (сторона 7): ${squareArea2}`);

//Task 4
type Status = 'active' | 'inactive' | 'new' ;

function getStatusColor(status: Status): string {
    switch (status) {
        case 'active':
            return 'green';
        case 'inactive':
            return 'gray';
        case 'new':
            return 'blue';
        default:
            const exhaustiveCheck: never = status;
            throw new Error(`Неизвестный статус: ${exhaustiveCheck}`);
    }
}

console.log("task 4: Тип Status и функция getStatusColor");
console.log(`Статус 'active' -> цвет: ${getStatusColor('active')}`);
console.log(`Статус 'inactive' -> цвет: ${getStatusColor('inactive')}`);
console.log(`Статус 'new' -> цвет: ${getStatusColor('new')}`);

//task 5
type StringFormatter = (str: string, uppercase?: boolean) => string;

const capitalizeFirstLetter: StringFormatter = (str: string, uppercase: boolean = false): string => {
    if (str.length === 0) return str;
    
    let result = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    
    if (uppercase) {
        result = result.toUpperCase();
    }
    
    return result;
};

const trimAndTransform: StringFormatter = (str: string, uppercase: boolean = false): string => {
    let result = str.trim();
    
    if (uppercase) {
        result = result.toUpperCase();
    }
    
    return result;
};

const reverseString: StringFormatter = (str: string, uppercase: boolean = false): string => {
    let result = str.split('').reverse().join('');
    
    if (uppercase) {
        result = result.toUpperCase();
    }
    
    return result;
};

const removeVowels: StringFormatter = (str: string, uppercase: boolean = false): string => {
    const vowels = ['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я', 'a', 'e', 'i', 'o', 'u'];
    let result = '';
    
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (vowels.indexOf(char.toLowerCase()) === -1) {
            result += char;
        }
    }
    
    if (uppercase) {
        result = result.toUpperCase();
    }
    
    return result;
};

const removeVowelsRegex: StringFormatter = (str: string, uppercase: boolean = false): string => {
    const result = str.replace(/[аеёиоуыэюяaeiou]/gi, '');
    
    if (uppercase) {
        return result.toUpperCase();
    }
    
    return result;
};

console.log("task 5: Тип StringFormatter и реализации");
console.log('capitalizeFirstLetter("привет мир"):', capitalizeFirstLetter("привет мир"));
console.log('trimAndTransform("  hello world  ", true):', trimAndTransform("  hello world  ", true));
console.log('removeVowels("hello world"):', removeVowels("hello world"));
console.log('removeVowels("hello world", true):', removeVowels("hello world", true));

//Task 6
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr.length > 0 ? arr[0] : undefined;
}

const numberArray = [10, 20, 30, 40, 50];
const stringArray = ["яблоко", "банан", "апельсин", "груша"];

console.log("task 6: Обобщенная функция getFirstElement");
console.log("Первый элемент массива числовых значений:", getFirstElement(numberArray));
console.log("Первый элемент массива строковых значений:", getFirstElement(stringArray));

//Task 7
interface HasId {
    id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === id) {
            return items[i];
        }
    }
    return undefined;
}

interface Product extends HasId {
    name: string;
    price: number;
    inStock: boolean;
}

interface Department extends HasId {
    name: string;
    floor: number;
    employees: number;
}

const products: Product[] = [
    { id: 101, name: "Смартфон", price: 45000, inStock: true },
    { id: 102, name: "Планшет", price: 32000, inStock: true },
    { id: 103, name: "Наушники", price: 5500, inStock: false },
    { id: 104, name: "Чехол", price: 1200, inStock: true }
];

const departments: Department[] = [
    { id: 201, name: "Разработка", floor: 4, employees: 25 },
    { id: 202, name: "Маркетинг", floor: 3, employees: 12 },
    { id: 203, name: "Продажи", floor: 2, employees: 18 }
];

const foundProduct = findById(products, 103);
const foundDepartment = findById(departments, 202);
const notFoundItem = findById(products, 999);

console.log("Task 7: Интерфейс HasId и функция findById");
console.log("Поиск товара с id=103:", foundProduct);
console.log("Поиск отдела с id=202:", foundDepartment);
console.log("Поиск несуществующего товара (id=999):", notFoundItem);