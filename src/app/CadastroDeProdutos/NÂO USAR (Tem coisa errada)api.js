// // import { NextResponse } from "next/server";
// import fs from "fs";
// import path from "path";

// const filePath = path.join(process.cwd(), "data", "produtos.json");

// function loadData() {
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data);
// }

// export function getProdutos() {
//     const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
//     return data.produtos;
//   }
  

// function saveData(data) {
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2));    ARRUMANDO ALGUNS PROBLEMAS
// }


// export function saveProdutos(produtos) {
//     fs.writeFileSync(filePath, JSON.stringify({ produtos }, null, 2));
//   }

// export async function GET() {
//   const data = loadData();
//   return NextResponse.json(data.produtos);
// }

// export async function DELETE(req) {
//   const { index } = await req.json();

//   const data = loadData();
//   data.produtos.splice(index, 1);
//   saveData(data);

//   return NextResponse.json({ success: true });
// }

// export async function PUT(req) {
//   const { index, novoNome } = await req.json();

//   const data = loadData();
//   data.produtos[index] = novoNome;
//   saveData(data);

//   return NextResponse.json({ success: true });
// }