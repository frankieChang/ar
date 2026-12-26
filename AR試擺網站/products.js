// ===== 商品資料：要新增或修改商品，改這個檔案就好 =====
// 每件商品需要：一張照片（放 photos 資料夾）和一個 3D 模型 .glb（放 models 資料夾，單位公尺、真實尺寸）
window.STORE = {
  name: "我的家具門市",          // 店名，會顯示在網站上方
  line: ""                        // 選填：LINE 連結，例如 https://line.me/ti/p/xxxx
};
window.PRODUCTS = [
  { id: "sideboard", name: "實木餐邊櫃（2抽4門）", w: 140, d: 40, h: 85, price: 0,
    material: "白臘木・淺木色", photo: "photos/sideboard.jpg", model: "models/sideboard.glb",
    note: "上排 2 抽屜、下排 4 門，指溝把手、斜腳設計。" },
  { id: "slatbed", name: "實木直條單人床 3.5尺", w: 112, d: 200, h: 90, price: 0,
    material: "白臘木・淺木色", photo: "photos/slatbed.jpg", model: "models/slatbed.glb",
    note: "床頭、床尾直條設計，適合兒童房與客房。" },
  { id: "glasscab", name: "實木玻璃門書櫃（5門組）", w: 200, d: 35, h: 190, price: 0,
    material: "白臘木・淺木色、玻璃門", photo: "photos/glasscab.jpg", model: "models/glasscab.glb",
    note: "上下兩層，3 門＋2 門兩組並排。" }
];
