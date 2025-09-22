// PascalCasing. mengawali nama komponen dengan huruf besar
/**
 * Komponen Message.
 *
 * Komponen fungsional React ini menampilkan pesan sapaan.
 * - Mendeklarasikan konstanta `name` dengan nilai "Vanya".
 * - Jika `name` bernilai truthy, maka akan merender elemen `<h1>` dengan tulisan "Hello Vanya".
 * - Jika `name` bernilai falsy, maka akan merender elemen `<h1>` dengan tulisan "Hello World".
 *
 * @returns {JSX.Element} Elemen heading dengan sapaan yang dipersonalisasi atau default.
 */
function Message() {
  // JSX: JavaScript XML
  const name = "Vanya";
  if (name) return <h1>Hello {name}</h1>;
  return <h1>Hello World</h1>;
}

export default Message;
