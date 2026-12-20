let items = [];
let invCount = 1;

document.getElementById('invDate').valueAsDate = new Date();

function addItem(){
  let name = document.getElementById('itemName').value.trim();
  let qty = parseInt(document.getElementById('itemQty').value) || 1;
  let price = parseInt(document.getElementById('itemPrice').value) || 0;
  if(!name || price<=0){ alert('Item ka naam aur Price likho!'); return; }
  items.push({name, qty, price});
  document.getElementById('itemName').value = '';
  document.getElementById('itemPrice').value = '';
  document.getElementById('itemQty').value = 1;
  renderItems();
}

function quickAdd(name, price){
  items.push({name, qty:1, price});
  renderItems();
}

function removeItem(i){
  items.splice(i,1);
  renderItems();
}

function renderItems(){
  let list = document.getElementById('itemList');
  list.innerHTML = '';
  document.getElementById('emptyMsg').style.display = items.length===0 ? 'block' : 'none';
  items.forEach((it,i)=>{
    let tr = document.createElement('tr');
    tr.innerHTML = `<td><b>${it.name}</b></td><td>${it.qty}</td><td>Rs ${it.price}</td><td><b>Rs ${it.qty*it.price}</b></td><td><button onclick="removeItem(${i})" style="background:#fee2e2;border:none;padding:6px 10px;border-radius:50px;cursor:pointer">❌</button></td>`;
    list.appendChild(tr);
  });
  calcTotal();
}

function calcTotal(){
  let sub = items.reduce((s,it)=>s+it.qty*it.price,0);
  let discP = parseFloat(document.getElementById('discount').value) || 0;
  let taxP = parseFloat(document.getElementById('tax').value) || 0;
  let discAmt = Math.round(sub * discP / 100);
  let afterDisc = sub - discAmt;
  let taxAmt = Math.round(afterDisc * taxP / 100);
  let grand = afterDisc + taxAmt;
  document.getElementById('subTotal').innerText = sub;
  document.getElementById('discAmt').innerText = discAmt;
  document.getElementById('taxAmt').innerText = taxAmt;
  document.getElementById('grandTotal').innerText = grand;
  return {sub, discAmt, taxAmt, grand};
}

function generateInvoice(){
  if(items.length===0){ alert('Pehle koi item add karo!'); return; }
  let shop = document.getElementById('shopName').value;
  let shopPhone = document.getElementById('shopPhone').value;
  let shopAddr = document.getElementById('shopAddress').value;
  let cust = document.getElementById('custName').value || 'Customer';
  let custPhone = document.getElementById('custPhone').value;
  let date = document.getElementById('invDate').value;
  let invNo = document.getElementById('invNo').value;
  let note = document.getElementById('note').value;
  let t = calcTotal();

  let rows = items.map(it=>`<tr><td>${it.name}</td><td>${it.qty}</td><td>Rs ${it.price}</td><td><b>Rs ${it.qty*it.price}</b></td></tr>`).join('');

  document.getElementById('previewBox').style.display = 'block';
  document.getElementById('invoicePreview').innerHTML = `
    <div class="inv-head">
      <div><h2>${shop}</h2><p>${shopAddr}<br>📞 ${shopPhone}</p></div>
      <div style="text-align:right"><h3>INVOICE</h3><p><b>${invNo}</b><br>Date: ${date}</p></div>
    </div>
    <div style="display:flex;justify-content:space-between;margin:15px 0">
      <div><b>Bill To:</b><br>${cust}<br>📞 ${custPhone}</div>
      <div style="text-align:right"><b>Payment:</b> Cash / JazzCash</div>
    </div>
    <table style="width:100%;border-collapse:collapse"><tr style="background:#f1f5f9"><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>${rows}</table>
    <div class="inv-total">
      <p>Sub Total: Rs ${t.sub}</p>
      <p>Discount: - Rs ${t.discAmt}</p>
      <p>Tax: + Rs ${t.taxAmt}</p>
      <h2>Grand Total: Rs ${t.grand}</h2>
    </div>
    <p style="text-align:center;margin-top:20px;border-top:1px dashed #ccc;padding-top:10px">❤️ ${note} ❤️<br>Pakistan Zindabad!</p>
  `;
  document.getElementById('previewBox').scrollIntoView({behavior:'smooth'});
}

function shareWhatsApp(){
  if(items.length===0){ alert('Pehle item add karo!'); return; }
  let shop = document.getElementById('shopName').value;
  let cust = document.getElementById('custName').value || 'Customer';
  let t = calcTotal();
  let listText = items.map(it=>`• ${it.name} x${it.qty} = Rs ${it.qty*it.price}`).join('%0A');
  let msg = `🧾 *${shop}*%0AInvoice: ${document.getElementById('invNo').value}%0A%0AHello ${cust},%0A%0A${listText}%0A%0A*Total: Rs ${t.grand}*%0A%0AShukriya!`;
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function clearAll(){
  items = [];
  invCount++;
  document.getElementById('invNo').value = 'INV-00' + invCount;
  document.getElementById('custName').value = '';
  document.getElementById('discount').value = 0;
  document.getElementById('tax').value = 0;
  document.getElementById('previewBox').style.display = 'none';
  renderItems();
}