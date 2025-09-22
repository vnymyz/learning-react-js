## Learn React JS

## Apa itu React JS ?

React adalah library javascript untuk membuat website yang dinamis dan interaktif untuk user. React itu biasa digunakan sebagai frontend atau User Interface (UI).

## Setup React

1. Pastikan anda memiliki node version terupdate seperti node 16 atau latest version. Link donwload Node JS : https://nodejs.org/en/download

```bash
$ node -v

output version : v22.12.0
```

## Creating React App

1. Kita bisa menggunakan cara CRA (Creating React App)

2. Bisa menggunakan Vite. Popular, lebih cepet dan ngasih bundle ukuran kecil.

```bash
npm create vite@4.1.0
```

Jika sudah nanti diminta untuk kasih nama project nya apa, framework pilih react dan pilih TypeScript. Package akan disiapkan dan selanjutnya kita :

```bash
# membuka lokasi project React App
cd react-app

# Menginstall semua dependencies react js
npm install

# menjalankan react js
npm run dev
```

## Project Structure

1. node_modules

- Berisi semua library pihak ketiga yang diinstal melalui npm.
- Folder ini otomatis dibuat saat kamu menjalankan npm install.
- Jangan diubah langsung dan biasanya diabaikan dalam version control (misal: .gitignore).

2. public

- Berisi file statis seperti gambar, video, favicon, dan file HTML utama (index.html).
- File di sini bisa diakses langsung oleh browser.
- React tidak memproses file di folder ini, kecuali saat build.

3. src

- Tempat utama untuk source code aplikasi React kamu.
- Berisi file TypeScript/JavaScript, komponen React, style (CSS/SCSS), dan utilitas.
- Semua logika aplikasi, tampilan, dan struktur komponen ada di sini.

Struktur Umum :

```
my-app/
├── node_modules/
├── public/
│ └── index.html
├── src/
│ ├── App.tsx
│ ├── index.tsx
│ └── components/
├── package.json
└── README.md
```

## Creating React Component

1. masuk ke file src dan klik new file untuk membuat file baru.
2. file tersebut diberi nama seperti "namafile.tsx". Message.tsx

```tsx
// Message.tsx buat nampilin hello biasa
function Message() {
  // JSX: JavaScript XML
  const name = "Vanya";
  if (name) return <h1>Hello {name}</h1>;
  return <h1>Hello World</h1>;
}

export default Message;
```

3. Message.tsx --> App.tsx

![alt text](img/image.png)

## React Ecosystem

![alt text](img/image-1.png)

Apa perbedaan Library dan Framework ?

![alt text](img/image-2.png)

![alt text](img/image-3.png)

## Building Components

![alt text](img/image-4.png)

- Installing Bootstrap :

```bash
npm install bootstrap@5.2.3
```

- Delete file index.css karena ini itu buat si vite.

- kita balik ke main.tsx dan apus import index.css jadi bootstrap.

- bikin folder baru pada folder src dengan nama components

- bikin file baru pada folder components Listgroup.tsx

- ubah pada file main.tsx untuk menampilkan list group

```tsx
// main.tsx
// Tampilan List of Group
import ListGroup from "./components/ListGroup";

function App() {
  return (
    <div>
      <ListGroup />
    </div>
  );
}

export default App;
```

- https://getbootstrap.com/docs/5.3/components/list-group/ untuk list group

before :

```tsx
// ListGroup.tsx
function ListGroup() {
  return <h1>List Group Component</h1>;
}

export default ListGroup;
```

After :

```tsx
// ListGroup.tsx
function ListGroup() {
  return (
    <ul className="list-group">
      <li className="list-group-item">An item</li>
      <li className="list-group-item">A second item</li>
      <li className="list-group-item">A third item</li>
      <li className="list-group-item">A fourth item</li>
      <li className="list-group-item">And a fifth one</li>
    </ul>
  );
}

export default ListGroup;
```

Typescript tidak bisa membaca class jadi kita perlu ganti nama class nya

## Fragments

```tsx
// ListGroup.tsx
import { Fragment } from "react";

function ListGroup() {
  return (
    <Fragment>
      <h1>List</h1>
      <ul className="list-group">
        <li className="list-group-item">An item</li>
        <li className="list-group-item">A second item</li>
        <li className="list-group-item">A third item</li>
        <li className="list-group-item">A fourth item</li>
        <li className="list-group-item">And a fifth one</li>
      </ul>
    </Fragment>
  );
}

export default ListGroup;
```

atau bisa

```tsx
// ListGroup.tsx
function ListGroup() {
  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        <li className="list-group-item">An item</li>
        <li className="list-group-item">A second item</li>
        <li className="list-group-item">A third item</li>
        <li className="list-group-item">A fourth item</li>
        <li className="list-group-item">And a fifth one</li>
      </ul>
    </>
  );
}

export default ListGroup;
```

## Rendering Lists

Daripada kita pake banyak ul li kita bisa looping pake cara map.

sebelum :

```tsx
// ListGroup.tsx
function ListGroup() {
  const items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        <li className="list-group-item">An item</li>
        <li className="list-group-item">A second item</li>
        <li className="list-group-item">A third item</li>
        <li className="list-group-item">A fourth item</li>
        <li className="list-group-item">And a fifth one</li>
      </ul>
    </>
  );
}

export default ListGroup;
```

sesudah :

```tsx
// ListGroup.tsx
function ListGroup() {
  const items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        {items.map((item) => (
          <li>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

Before giving key :
![alt text](img/image-5.png)

After :

```tsx
// ListGroup.tsx
function ListGroup() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li
            className="list-group-item"
            key={item}
            onClick={() => console.log(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

![alt text](img/image-6.png)

## Conditional Rendering

semisal kita mau looping content atau get all content tapi ditambahin kondisi tertentu.

before :

```tsx
// ListGroup.tsx
function ListGroup() {
  const items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        {items.map((item) => (
          <li>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

after :

```tsx
// ListGroup.tsx
function ListGroup() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];
  items = [];

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

## Handling Event

- cek di console pas onclick

- Ini untuk berapa kali suatu item di clicked :

```tsx
// ListGroup.tsx
function ListGroup() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li
            className="list-group-item"
            key={item}
            onClick={() => console.log("Clicked")}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

- untuk melihat item apa saja yang di klik :

```tsx
 onClick={() => console.log(item)}
```

- buat cek tiap index pada tiap item yg klik di console :

```tsx
{items.map((item, index) => (
          <li
            className="list-group-item"
            key={item}
            onClick={() => console.log(item, index)}
          >
```

- untuk melihat dia ini tipe object apa bisa nge cek dengan event (event object) :

```tsx
// ListGroup.tsx
<>
  <h1>List</h1>
  {items.length === 0 && <p>No item found</p>}
  <ul className="list-group">
    {items.map((item, index) => (
      <li
        className="list-group-item"
        key={item}
        onClick={(event) => console.log(event)}
      >
        {item}
      </li>
    ))}
  </ul>
</>
```

nanti di console akan muncul seperti ini :

```console
SyntheticBaseEvent {_reactName: 'onClick', _targetInst: null, type: 'click', nativeEvent: PointerEvent, target: li.list-group-item, …}
altKey:false
bubbles:true
button:0
buttons:0
cancelable:true
<!-- ini adalah arah cursor kita dimana pas nge klik -->
clientX:118
clientY:65
<!-- end of ini adalah arah cursor kita dimana pas nge klik -->
ctrlKey:false
currentTarget:null
defaultPrevented:false
detail:1
eventPhase:3
getModifierState:ƒ modifierStateGetter(keyArg)
isDefaultPrevented:ƒ functionThatReturnsFalse()
isPropagationStopped:ƒ functionThatReturnsFalse()
isTrusted:true
metaKey:false
movementX:0
movementY:0
nativeEvent:PointerEvent {isTrusted: true, pointerId: 2, width: 1, height: 1, pressure: 0, …}
pageX:118
pageY:65
relatedTarget:null
screenX:157
screenY:269
shiftKey:false
target:li.list-group-item
timeStamp:2425.899999999441
type:"click"
view:Window {window: Window, self: Window, document: document, name: '', location: Location, …}
_reactName:"onClick"
_targetInst:null
[[Prototype]]:Object
```

Daripada kita nulis di dalam return nya dimana itu tempat buat html dan react component. kita buat aja handler buat event nya di ListGroup.tsx:

ListGroup.tsx :

```tsx
// ListGroup.tsx
import { MouseEvent } from "react";

function ListGroup() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  // event handler. handling click event
  const handleClick = (event: MouseEvent) => console.log(event);

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li className="list-group-item" key={item} onClick={handleClick}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

## Managing State

Semisal kita mau nge klik suatu item terus Highlight kita lagi di item yang mana.

Nanti cek di console.

disini kurang lebih ceritanya kita membuat komponen yang memiliki state yang dapat berubah setiap waktu.

ListGroup.tsx :

```tsx
// ListGroup.tsx
import { useState } from "react";

function ListGroup() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  // hook ini ngasih tau bahwa nanti komponen ini bisa punya data atau state yang
  // bisa berubah setiap waktu
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

## Passing Data Via Props

Semisal kita mau nampilin list nama dan list warna. kita enggak pengen buat ulang list nya. gimana caranya kita membuat komponen nya di reuse atau reuseable ?

Ya disini kita menggunakan props atau properties. biar kita bisa nge pass data ke dalam komponen kita.

```tsx
// ListGroup.tsx
import { useState } from "react";

interface Props {
  items: string[];
  heading: string;
}

function ListGroup(props: Props) {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];
```

```tsx
// App.tsx
// Tampilan List of Group
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  return (
    <div>
      <ListGroup items={items} heading="Kota" />
    </div>
  );
}

export default App;
```

```tsx
// ListGroup.tsx
import { useState } from "react";

// buat props nya
interface Props {
  items: string[];
  heading: string;
}

// isi function parameter dengan props
function ListGroup({ items, heading }: Props) {
  // hook ini ngasih tau bahwa nanti komponen ini bisa punya data atau state yang
  // bisa berubah setiap waktu
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

## Passing Functions Via Props

Void tidak mengembalikan value.

Semisal kita ingin select beberapa item dan juga pengen tampil juga di console maka :

```tsx
// App.tsx
// Tampilan List of Group
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

  // Passing functions via props
  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup items={items} heading="Kota" onSelectItem={handleSelectItem} />
    </div>
  );
}

export default App;
```

```tsx
// ListGroup.tsx
import { useState } from "react";

interface Props {
  items: string[];
  heading: string;
  // (item:string) => void
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  // hook ini ngasih tau bahwa nanti komponen ini bisa punya data atau state yang
  // bisa berubah setiap waktu
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    // dalam sini kamu hanya bisa pake html atau react component
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
```

Hasil Console pas di klik item nya :

```console
App.tsx:8 Jakarta
App.tsx:8 Bandung
App.tsx:8 Bali
App.tsx:8 Semarang
App.tsx:8 Bogor
App.tsx:8 Semarang
App.tsx:8 Bali
App.tsx:8 Bandung
```

## State Vs Props

1. Props

- Input yang di passed atau diteruskan ke komponen.
- mirip dengan functional arguments atau function yang memiliki beberapa argumen.
- immutable (tidak bisa diubah)

2. State

- Data yang diatur oleh komponen yang dapat berubah setiap waktu
- mirip dengan variabel lokal
- Data yang mutable atau yang bisa berubah

## Passing Children

- Membuat komponen yang bisa menerima children.

- Membuat file baru Alert.tsx di dalam folder komponen.

- Cek extension react :

```txt
Name: ES7+ React/Redux/React-Native snippets
Id: dsznajder.es7-react-js-snippets
Description: Extensions for React, React-Native and Redux in JS/TS with ES7+ syntax. Customizable. Built-in integration with prettier.
Version: 4.4.3
Publisher: dsznajder
VS Marketplace Link: https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets
```

- kalau kita ketik rafce. kita kayak dikasih template membuat function nya gtu :

```tsx
// Alert.tsx
// Daripada kita mendefinisikan function dan export in
// kita bisa pake shortcut
import React from "react";

const Alert = () => {
  return <div>Alert</div>;
};

export default Alert;
```

- Delete Semua ListGroup yang kita punya di App.tsx

- Tambahkan component pada App yaitu component alert.tsx

- Ambil bootstrap alert : https://getbootstrap.com/docs/5.3/components/alerts/

```tsx
// Alert.tsx
// Alert Component
// Daripada kita mendefinisikan function dan export in
// kita bisa pake shortcut

import { ReactNode } from "react";

// dengan menggunakan children kita bisa nerusin text kita yg di app sebagai child
interface Props {
  children: ReactNode;
}

const Alert = ({ children }: Props) => {
  return <div className="alert alert-primary">{children}</div>;
};

export default Alert;
```

```tsx
// App.tsx
// Tampilan Alert
import React from "react";
import Alert from "./components/Alert";

const App = () => {
  return (
    <div>
      <Alert>Hello World</Alert>
    </div>
  );
};
```

## Building Button Component

Bootstrap : https://getbootstrap.com/docs/5.3/components/buttons/

```html
<button type="button" class="btn btn-primary">Primary</button>
<button type="button" class="btn btn-secondary">Secondary</button>
<button type="button" class="btn btn-success">Success</button>
<button type="button" class="btn btn-danger">Danger</button>
<button type="button" class="btn btn-warning">Warning</button>
<button type="button" class="btn btn-info">Info</button>
<button type="button" class="btn btn-light">Light</button>
<button type="button" class="btn btn-dark">Dark</button>

<button type="button" class="btn btn-link">Link</button>
```

Membuat Komponen Button :

```tsx
import React from "react";

// Make the interface dynamic
// Tambah props buat ganti warna
interface Props {
  children: string;
  color: string;
  onClick: () => void;
}

const Button = ({ children, onClick, color }: Props) => {
  return (
    <button className={"btn btn-" + color} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
```

Menambahkan komponen di dalam App.tsx :

```tsx
import Button from "./components/Button";

// bisa ganti warna juga tapi di component code
// Tampilan untuk Button
function App() {
  return (
    <div>
      <Button color="secondary" onClick={() => console.log("Clicked")}>
        This is My Button
      </Button>
    </div>
  );
}
```

nanti akan tampil tombol dan coba cek di console bisa di klik atau tidak.

## Building Alert Component when clicked it shows alert

- Menambahkan alert pada button component di dalam App.tsx

```tsx
// App.tsx
import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";

// bisa ganti warna juga tapi di component code
// Tampilan untuk Button
// render semisal kalau button nya di pencet alert nya muncul
function App() {
  // render
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>
          Beep You Clicked the button !
        </Alert>
      )}
      <Button color="primary" onClick={() => setAlertVisibility(true)}>
        This is My Button
      </Button>
    </div>
  );
}

export default App;
```

```tsx
// Alert.tsx component
// Alert Component
// Daripada kita mendefinisikan function dan export in
// kita bisa pake shortcut

import { ReactNode } from "react";

// dengan menggunakan children kita bisa nerusin text kita yg di app sebagai child
interface Props {
  children: ReactNode;
  onClose: () => void;
}

const Alert = ({ children, onClose }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">
      {children}
      {/* Ambil dari bootstrap yg button close ini */}
      {/* https://getbootstrap.com/docs/5.3/components/alerts/#dismissing */}
      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alert;
```
