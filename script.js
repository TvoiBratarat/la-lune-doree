const LANGS = ['ja', 'en', 'fr'];
const T = {
  nav_order:['ご注文','Order','Commande'], ta_sour:['すっぱい','Sour','Acide'], ta_salty:['しょっぱい','Salty','Salé'],
  order_p:['お料理の数（0〜99）を選ぶと、合計金額が表示されます。','Choose quantities from 0 to 99 to see your total.','Choisissez les quantités de 0 à 99 pour voir le total.'],
  empty:['まだ何も選ばれていません。メニューの「＋」で追加できます。','Nothing selected yet. Press “+” on a dish to add it.','Rien de sélectionné. Appuyez sur « + » sur un plat.'],
  total:['合計（税込）','Total (tax incl.)','Total (TTC)'], clear:['注文をクリア','Clear order','Vider la commande'], qty:['数量','Quantity','Quantité'],
  title:['La Lune Dorée | 南青山のフレンチ','La Lune Dorée | French restaurant in Tokyo','La Lune Dorée | Restaurant français à Tokyo'],
  nav_about:['私たちについて','About','À propos'], nav_fame:['当店の名物','Our fame','Notre renommée'], nav_menu:['メニュー','Menu','Carte'],
  nav_picker:['お料理選び','Find a dish','Trouver un plat'], nav_contact:['アクセス','Contact','Contact'],
  nav_reviews:['お客様の声','Reviews','Avis'],
  review_name:['お名前','Your name','Votre nom'],
  review_text:['レビュー','Review','Avis'],
  review_submit:['レビューを投稿','Post review','Publier l’avis'],
  reviews_p:['ご来店の感想やおすすめのお料理を教えてください。','Share your visit and your favourite dish.','Partagez votre expérience et votre plat préféré.'],
  r_name:['お名前','Name','Nom'],
  r_message:['レビュー','Review','Avis'],
  r_rating:['評価','Rating','Note'],
  r_photo:['写真またはGIFを添付','Attach photo or GIF','Ajouter une photo ou un GIF'],
  btn_send:['送信','Send','Envoyer'],
  review_thanks:['レビューありがとうございます！','Thank you for your review!','Merci pour votre avis !'],
  review_fake_1:['名物料理は言葉にできないほど素晴らしいです！','The signature dish is indescribably wonderful!','Le plat signature est merveilleusement indescriptible !'],
  review_fake_2:['サービスも料理も素晴らしく、立地も最高です！','Excellent service, excellent dishes, and an excellent location!','Excellent service, excellents plats et emplacement parfait !'],
  review_person_1:['公式レビュー','Guest review','Avis invité'],
  review_person_2:['公式レビュー','Guest review','Avis invité'],
  prep_time:['調理時間','Preparation','Préparation'],
  time_total:['おおよその調理時間','Estimated preparation time','Temps de préparation estimé'],
  minutes:['分','min','min'],
  badge:['ミシュラン一つ星','One Michelin star','Une étoile Michelin'],
  hero_p:['南青山で味わう本格フランス料理。旬の国産食材と受け継がれたレシピを、キャンドルの灯りとともに。','French cooking in Minami-Aoyama: seasonal Japanese produce, classic recipes, candlelight.','Cuisine française à Minami-Aoyama : produits japonais de saison, recettes classiques, bougies.'],
  btn_pick:['お料理を探す','Find a dish','Trouver un plat'], btn_reset:['リセット','Reset','Réinitialiser'],
  about_p:['2009年、南青山の小さな一軒家で開店。シェフのエレーヌ・マルソーが家族のレシピ帳をもとに、仕込みから仕上げまで手がけます。席数は40、暖炉のある落ち着いた空間です。','Opened in 2009 in a small house in Minami-Aoyama. Chef Hélène Marceau cooks from her family recipe books, from prep to plating. Forty seats and a fireplace.','Ouvert en 2009 dans une petite maison de Minami-Aoyama. La cheffe Hélène Marceau cuisine d’après les carnets de sa famille. Quarante couverts et une cheminée.'],
  f1_h:['ミシュラン一つ星','One Michelin star','Une étoile Michelin'], f1_p:['2019年から連続で一つ星を獲得。素材の味を生かした繊細な火入れが評価されています。','One star since 2019, praised for delicate cooking that lets the ingredients speak.','Une étoile depuis 2019 pour une cuisson délicate qui respecte le produit.'],
  f2_h:['五時間煮込む牛肉の赤ワイン煮','Beef bourguignon, braised five hours','Bœuf bourguignon mijoté cinq heures'], f2_p:['看板料理。毎朝仕込み、ブルゴーニュ産ワインでじっくり煮込みます。','Our signature dish, started every morning with Burgundy wine.','Notre plat signature, préparé chaque matin au vin de Bourgogne.'],
  f3_h:['国産の旬の食材','Seasonal Japanese produce','Produits japonais de saison'], f3_p:['契約農家の野菜と、市場で選ぶ魚介。フランス料理に日本の季節を重ねます。','Vegetables from partner farms, seafood chosen at the market: French cooking with Japanese seasons.','Légumes de fermes partenaires, poissons choisis au marché : la cuisine française aux saisons du Japon.'],
  picker_p:['ご希望を選ぶと、下のメニューが自動で絞り込まれます。','Choose your preferences and the menu below narrows down by itself.','Choisissez vos envies : la carte ci-dessous se réduit automatiquement.'],
  f_budget:['上限予算','Maximum price','Prix maximum'], f_spice:['辛さ','Spiciness','Piment'], sp_any:['こだわらない','Any','Peu importe'],
  sp_none:['辛さなし','No spice','Sans piment'], sp_mid:['中辛まで','Up to medium','Jusqu’à moyen'], f_taste:['味わい','Taste','Goût'],
  ta_any:['指定なし','Any','Tous'], ta_hearty:['濃厚でボリュームあり','Hearty and spiced','Copieux et épicé'], ta_sweet:['甘い','Sweet','Sucré'], ta_light:['軽め','Light','Léger'],
  f_kcal:['カロリー','Calories','Calories'], kc_any:['制限なし','No limit','Sans limite'], kc_400:['400kcalまで','Up to 400 kcal','Jusqu’à 400 kcal'], kc_600:['600kcalまで','Up to 600 kcal','Jusqu’à 600 kcal'], kc_800:['800kcalまで','Up to 800 kcal','Jusqu’à 800 kcal'],
  f_noalc:['アルコールを使わない','No alcohol in the dish','Sans alcool dans le plat'],
  none:['該当するお料理がありません。予算を上げるか、条件をゆるめてください。','Nothing matches. Raise the budget or relax a filter.','Aucun résultat. Augmentez le budget ou assouplissez un critère.'],
  alc:['アルコール使用','contains alcohol','contient de l’alcool'], addr:['〒107-0062 東京都港区南青山5-12-8','5-12-8 Minami-Aoyama, Minato-ku, Tokyo 107-0062','5-12-8 Minami-Aoyama, Minato-ku, Tokyo 107-0062'],
  hours:['火〜日 18:00–23:00（月曜定休）','Tue–Sun 18:00–23:00 (closed Mondays)','Mar–dim 18h00–23h00 (fermé le lundi)'],
  foot:['© La Lune Dorée　学習用に作った架空のレストランです。ミシュランの星も架空の表示です。','© La Lune Dorée. A fictional restaurant made for a class project; the Michelin star is fictional too.','© La Lune Dorée. Restaurant fictif créé pour un projet de cours ; l’étoile Michelin est fictive aussi.']
};
const TASTE = {hearty:['濃厚','hearty and spiced','copieux et épicé'], sweet:['甘い','sweet','sucré'], light:['軽め','light','léger'], sour:['酸味','sour','acidulé'], salty:['塩味','salty','salé']};
const SPICE = [['辛くない','not spicy','pas épicé'],['ほんのり辛い','mildly spicy','légèrement épicé'],['中辛','medium','moyennement épicé'],['辛い','hot','piquant']];
const UI_T = {
  ja: {admin:'管理者', file_choose:'ファイルを選択', file_none:'ファイルが選択されていません', email:'メールアドレス', password:'パスワード', sign_in:'ログイン', sign_out:'ログアウト', file_label:'写真またはGIFを添付'},
  en: {admin:'Admin', file_choose:'Choose file', file_none:'No file selected', email:'Email', password:'Password', sign_in:'Sign in', sign_out:'Sign out', file_label:'Attach photo or GIF'},
  fr: {admin:'Administration', file_choose:'Choisir un fichier', file_none:'Aucun fichier sélectionné', email:'Adresse e-mail', password:'Mot de passe', sign_in:'Se connecter', sign_out:'Se déconnecter', file_label:'Joindre une photo ou un GIF'}
};
const items = n => [n + '品', n + (n > 1 ? ' items' : ' item'), n + (n > 1 ? ' plats' : ' plat')];
const foundText = n => ['該当するお料理：' + n + '品', 'Matching dishes: ' + n, 'Plats correspondants : ' + n];
const dishes = [
  {n:['オニオンスープ','Onion soup','Soupe à l’oignon'],d:['じっくり炒めた玉ねぎとグリュイエールチーズ','Slow-cooked onions, melted Gruyère','Oignons confits, gruyère fondu'],p:1600,k:380,s:0,t:['hearty','salty'],a:true},
  {n:['ニース風サラダ','Salade niçoise','Salade niçoise'],d:['ツナ、卵、オリーブのサラダ','Tuna, egg and olive salad','Salade au thon, œuf et olives'],p:2200,k:420,s:0,t:['light','salty'],a:false},
  {n:['エスカルゴ','Escargots','Escargots'],d:['ガーリックバターで焼いたエスカルゴ','Snails baked in garlic butter','Escargots au beurre persillé'],p:2400,k:450,s:1,t:['hearty','salty'],a:false},
  {n:['牛肉の赤ワイン煮','Beef bourguignon','Bœuf bourguignon'],d:['赤ワインで五時間煮込んだ牛肉','Beef braised five hours in red wine','Bœuf mijoté cinq heures au vin rouge'],p:4200,k:780,s:1,t:['hearty'],a:true},
  {n:['鴨のコンフィ','Duck confit','Confit de canard'],d:['ローズマリー香るポテト添え','With rosemary potatoes','Pommes de terre au romarin'],p:3800,k:720,s:1,t:['hearty','salty'],a:false},
  {n:['ラタトゥイユ','Ratatouille','Ratatouille'],d:['夏野菜のハーブ焼き','Summer vegetables baked with herbs','Légumes d’été aux herbes'],p:2000,k:310,s:1,t:['light'],a:false},
  {n:['ブイヤベース','Bouillabaisse','Bouillabaisse'],d:['サフラン香る南仏の魚介スープ','Provençal fish stew with saffron','Soupe de poissons au safran'],p:4800,k:560,s:2,t:['hearty','salty'],a:true},
  {n:['タルト・タタン','Tarte Tatin','Tarte Tatin'],d:['キャラメリゼしたりんごのタルト','Caramelised upside-down apple tart','Tarte aux pommes caramélisées'],p:1400,k:460,s:0,t:['sweet','sour'],a:true},
  {n:['クレームブリュレ','Crème brûlée','Crème brûlée'],d:['パリッと焦がしたバニラクリーム','Vanilla custard, crackling caramel','Crème vanille, caramel croquant'],p:1300,k:410,s:0,t:['sweet'],a:false},
  {n:['ベリーのソルベ','Berry sorbet','Sorbet aux fruits rouges'],d:['森のベリーの軽いシャーベット','Light wild berry sorbet','Sorbet léger aux baies sauvages'],p:900,k:150,s:0,t:['sweet','sour'],a:false},
  {n:['レモンタルト','Lemon tart','Tarte au citron'],d:['さわやかな酸味のあるレモンクリーム','Zesty lemon cream tart','Crème au citron sur pâte sablée'],p:1500,k:380,s:0,t:['sweet','sour'],a:false},
  {n:['ポロねぎのビネグレット','Leeks vinaigrette','Poireaux vinaigrette'],d:['マスタード風味のすっぱいドレッシング','Tangy mustard vinaigrette','Vinaigrette à la moutarde'],p:1700,k:240,s:1,t:['light','sour'],a:false},
  {n:['チーズの盛り合わせ','Cheese plate','Plateau de fromages'],d:['フランス産チーズ4種とドライフルーツ','Four French cheeses, dried fruit','Quatre fromages français, fruits secs'],p:2600,k:520,s:0,t:['hearty','salty'],a:false},
  {n:['ステーク・オ・ポワヴル','Steak au poivre','Steak au poivre'],d:['あらびき胡椒とコニャックのソース','Pepper-crusted steak, cognac sauce','Steak poivré, sauce au cognac'],p:4500,k:760,s:2,t:['hearty','salty'],a:true},
  {n:['ビーフタルタル','Beef tartare','Tartare de bœuf'],d:['ケッパー入り、ピリッと辛い生牛肉','Hand-cut beef with capers and a fiery kick','Bœuf coupé au couteau, câpres, piment'],p:3200,k:480,s:3,t:['hearty','salty'],a:false},
  {n:['バスク風チキン煮込み','Poulet basquaise','Poulet basquaise'],d:['パプリカとエスペレット唐辛子のトマト煮','Chicken stewed with peppers and espelette','Poulet aux poivrons et piment d’Espelette'],p:3400,k:610,s:2,t:['hearty'],a:false},
  {n:['ムール貝の白ワイン蒸し','Moules marinières','Moules marinières'],d:['白ワインとエシャロットで蒸したムール貝','Mussels steamed in white wine and shallots','Moules au vin blanc et échalotes'],p:2800,k:340,s:0,t:['light','salty'],a:true},
  {n:['キッシュ・ロレーヌ','Quiche lorraine','Quiche lorraine'],d:['ベーコンとグリュイエールのキッシュ','Bacon and Gruyère quiche','Quiche au lard et gruyère'],p:1900,k:540,s:0,t:['hearty','salty'],a:false},
  {n:['サーモンのオゼイユソース','Salmon with sorrel','Saumon à l’oseille'],d:['ほんのり酸味のあるハーブクリーム','Salmon in tangy sorrel cream','Saumon, crème à l’oseille'],p:3600,k:520,s:0,t:['light','sour'],a:false},
  {n:['プロフィットロール','Profiteroles','Profiteroles'],d:['バニラアイス入りシュー、温かいチョコがけ','Choux, vanilla ice cream, hot chocolate','Choux, glace vanille, chocolat chaud'],p:1600,k:520,s:0,t:['sweet'],a:false},
  {n:['クレープ・シュゼット','Crêpes Suzette','Crêpes Suzette'],d:['オレンジソースをフランベしたクレープ','Orange crêpes flambéed with Grand Marnier','Crêpes à l’orange flambées au Grand Marnier'],p:1800,k:430,s:0,t:['sweet','sour'],a:true},
  {n:['ショコラムース','Chocolate mousse','Mousse au chocolat'],d:['ビターチョコレートの濃厚なムース','Rich dark chocolate mousse','Mousse intense au chocolat noir'],p:1200,k:360,s:0,t:['sweet'],a:false}
];

const cookTime = [25, 15, 20, 300, 180, 35, 50, 60, 45, 10, 40, 15, 20, 35, 20, 45, 25, 35, 30, 25, 20, 15];
const COOK_STATION = ['hot','cold','hot','hot','hot','hot','hot','dessert','dessert','dessert','dessert','cold','cold','hot','cold','hot','hot','hot','hot','dessert','dessert','dessert'];

let li = 0;
const qty = {};
const t = k => T[k][li];
const yen = n => '¥' + n.toLocaleString('en-US');
const $ = id => document.getElementById(id);
const form = $('picker-form');
const priceOut = $('price-out');
const status = $('status');
const menuList = $('menu-list');

function dishHtml(x) {
  const id = dishes.indexOf(x);
  const meta = [
    x.k + ' kcal',
    x.t.map(g => TASTE[g][li]).join('/'),
    SPICE[x.s][li],
    `${t('prep_time')}: ${cookTime[id]} ${t('minutes')}`
  ];
  if (x.a) meta.push(t('alc'));
  return `<li class="dish" data-id="${id}"><h3>${x.n[li]}</h3><span class="price">${yen(x.p)}</span>
    <p>${x.d[li]}</p><small>${meta.join(li ? ', ' : '、')}</small>
    <div class="qty" data-id="${id}"><button type="button" data-d="-1" aria-label="−">−</button>
    <input type="number" min="0" max="99" value="${qty[id] || 0}" aria-label="${t('qty')}">
    <button type="button" data-d="1" aria-label="+">+</button></div></li>`;
}

function estimatePreparationTime() {
  const workload = {hot: 0, cold: 0, dessert: 0};
  dishes.forEach((dish, id) => {
    const quantity = qty[id] || 0;
    if (!quantity) return;
    const station = COOK_STATION[id];
    const extraPortion = Math.max(2, Math.ceil(cookTime[id] * 0.35));
    workload[station] += cookTime[id] + (quantity - 1) * extraPortion;
  });
  const busiestStation = Math.max(0, ...Object.values(workload));
  return busiestStation ? Math.ceil((busiestStation + 3) / 5) * 5 : 0;
}

function renderOrder() {
  let count = 0;
  let sum = 0;
  let totalMinutes = estimatePreparationTime();
  let rows = '';
  dishes.forEach((x, id) => {
    const quantity = qty[id] || 0;
    if (!quantity) return;
    count += quantity;
    sum += quantity * x.p;
    rows += `<li class="dish"><h3>${x.n[li]} × ${quantity}</h3><span class="price">${yen(quantity * x.p)}</span>
      <small>${t('prep_time')}: ${cookTime[id]} × ${quantity} = ${cookTime[id] * quantity} ${t('minutes')}</small></li>`;
  });
  $('order-list').innerHTML = rows || `<li class="empty">${t('empty')}</li>`;
  $('total').textContent = yen(sum);
  $('time-total').textContent = count ? `${totalMinutes} ${t('minutes')}` : `0 ${t('minutes')}`;
  $('cart').hidden = !count;
  $('cart').innerHTML = `${items(count)[li]} <strong>${yen(sum)}</strong> · ${totalMinutes} ${t('minutes')}`;
}

function setQty(id, value) {
  qty[id] = Math.min(99, Math.max(0, Number.isFinite(value) ? value : 0));
  document.querySelectorAll('.qty').forEach(control => {
    control.querySelector('input').value = qty[control.dataset.id] || 0;
  });
  renderOrder();
}

document.addEventListener('click', e => {
  const button = e.target.closest('.qty button');
  if (!button) return;
  const id = button.parentNode.dataset.id;
  setQty(id, (qty[id] || 0) + Number(button.dataset.d));
});

document.addEventListener('change', e => {
  if (!e.target.matches('.qty input')) return;
  setQty(e.target.closest('.qty').dataset.id, parseInt(e.target.value, 10));
});

$('clear').addEventListener('click', () => {
  Object.keys(qty).forEach(id => delete qty[id]);
  document.querySelectorAll('.qty input').forEach(input => { input.value = 0; });
  renderOrder();
});

const SUPABASE_URL = 'https://qfmkokmdtcswawqfrfat.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_EXBIznvKOhIJrh1qX6fwmw_BYdM0y5T';

let supabaseClient = null;
let reviews = [];

try {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
} catch (_) {
  supabaseClient = null;
}

try {
  const savedReviews = JSON.parse(localStorage.getItem('reviews') || '[]');
  reviews = Array.isArray(savedReviews) ? savedReviews : [];
} catch (_) {
  reviews = [];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  })[character]);
}

let isAdmin = false;

function getFakeReviews() {
  return [
    {
      name: t('review_person_1'),
      text: t('review_fake_1'),
      rating: 5,
      image: 'images/dish1.jpg'
    },
    {
      name: t('review_person_2'),
      text: t('review_fake_2'),
      rating: 5,
      image: 'images/dish2.jpg'
    }
  ];
}

function updateRatingSummary() {
  const allReviews = [...getFakeReviews(), ...reviews];
  const ratings = allReviews
    .map(review => Number(review.rating))
    .filter(rating => Number.isFinite(rating) && rating >= 1 && rating <= 5);
  const average = ratings.length
    ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
    : 0;

  $('site-rating').textContent = average.toFixed(1);
  $('rating-count').textContent = `(${ratings.length})`;
  document.querySelector('.site-rating')?.setAttribute(
    'aria-label',
    `${average.toFixed(1)} out of 5, ${ratings.length} reviews`
  );
}

function renderReviews() {
  const allReviews = [...getFakeReviews(), ...reviews];
  $('review-list').innerHTML = allReviews.map(review => {
    const rating = Math.min(5, Math.max(1, Number(review.rating) || 5));
    const image = typeof review.image_url === 'string'
      ? review.image_url
      : typeof review.image === 'string' ? review.image : '';
    const safeImage = /^(images\/|https:\/\/|data:image\/)/.test(image)
      ? escapeHtml(image)
      : '';

    return `
      <article class="review-card">
        <div class="review-stars" aria-label="${rating}/5">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</div>
        ${safeImage ? `<img class="review-photo" src="${safeImage}" alt="">` : ''}
        <p>“${escapeHtml(review.message || review.text)}”</p>
        <strong>${escapeHtml(review.name)}</strong>
        ${isAdmin && review.id ? `<button class="review-delete" type="button" data-review-id="${review.id}">Удалить</button>` : ''}
      </article>
    `;
  }).join('');

  updateRatingSummary();
}

async function loadSupabaseReviews() {
  if (!supabaseClient) return;

  const {data, error} = await supabaseClient
    .from('reviews')
    .select('id,name,message,rating,image_url,created_at')
    .order('created_at', {ascending: false})
    .limit(100);

  if (!error && Array.isArray(data)) {
    reviews = data;
    renderReviews();
  } else {
    $('review-status').textContent = 'Подключение к базе отзывов пока не настроено.';
  }
}

$('review-form').addEventListener('submit', async e => {
  e.preventDefault();
  const fields = new FormData(e.currentTarget);
  const name = String(fields.get('name') || '').trim();
  const message = String(fields.get('message') || '').trim();
  const rating = Number(fields.get('rating')) || 5;
  const photo = e.currentTarget.elements.photo.files[0];
  if (!name || !message) return;

  let imageUrl = '';

  if (photo) {
    if (!photo.type.startsWith('image/') || photo.size > 2 * 1024 * 1024) {
      $('review-status').textContent = 'Выберите изображение или GIF размером не более 2 МБ.';
      return;
    }

    if (supabaseClient) {
      const extension = photo.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
      const fileName = `review-${Date.now()}-${crypto.randomUUID?.() || Math.random().toString(36).slice(2)}.${extension}`;
      const {error: uploadError} = await supabaseClient.storage
        .from('review-media')
        .upload(fileName, photo, {cacheControl: '3600', upsert: false});

      if (uploadError) {
        $('review-status').textContent = 'Не удалось загрузить фото. Проверьте Storage в Supabase.';
        return;
      }

      const {data: publicUrl} = supabaseClient.storage
        .from('review-media')
        .getPublicUrl(fileName);
      imageUrl = publicUrl.publicUrl;
    } else {
      imageUrl = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(photo);
      });
    }
  }

  if (supabaseClient) {
    const {error} = await supabaseClient
      .from('reviews')
      .insert([{name, message, rating, image_url: imageUrl || null}]);

    if (error) {
      $('review-status').textContent = 'Не удалось отправить отзыв. Проверьте настройки таблицы.';
      return;
    }

    await loadSupabaseReviews();
  } else {
    reviews.unshift({name, message, rating, image: imageUrl});
    try { localStorage.setItem('reviews', JSON.stringify(reviews)); } catch (_) {}
    renderReviews();
  }

  e.currentTarget.reset();
  $('review-status').textContent = t('review_thanks');
});

$('admin-toggle').addEventListener('click', () => {
  $('admin-panel').hidden = !$('admin-panel').hidden;
});

async function syncAdminSession() {
  if (!supabaseClient) return;
  const {data} = await supabaseClient.auth.getSession();
  const user = data.session?.user || null;
  isAdmin = Boolean(user && user.app_metadata?.role === 'admin');

  $('admin-login-form').hidden = Boolean(user);
  $('admin-session').hidden = !Boolean(user);
  $('admin-email').textContent = user?.email || '';
  renderReviews();
}

$('admin-login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const fields = new FormData(e.currentTarget);

  const {error} = await supabaseClient.auth.signInWithPassword({
    email: String(fields.get('email') || '').trim(),
    password: String(fields.get('password') || '')
  });

  if (error) {
    $('review-status').textContent = 'Не удалось войти как администратор.';
    return;
  }

  e.currentTarget.reset();
  await syncAdminSession();
});

$('admin-logout').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  isAdmin = false;
  $('admin-login-form').hidden = false;
  $('admin-session').hidden = true;
  renderReviews();
});

document.addEventListener('click', async e => {
  const button = e.target.closest('.review-delete');
  if (!button || !isAdmin) return;

  if (!confirm('Удалить этот отзыв?')) return;

  const reviewId = Number(button.dataset.reviewId);
  const {error} = await supabaseClient
    .from('reviews')
    .delete()
    .eq('id', reviewId);

  if (error) {
    $('review-status').textContent = 'Не удалось удалить отзыв.';
    return;
  }

  await loadSupabaseReviews();
});

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange(() => syncAdminSession());
  supabaseClient
    .channel('public-reviews')
    .on('postgres_changes', {event: '*', schema: 'public', table: 'reviews'}, () => loadSupabaseReviews())
    .subscribe();
}

syncAdminSession();

function applyUiLanguage() {
  const words = UI_T[LANGS[li]];
  document.querySelectorAll('[data-ui-i18n]').forEach(element => {
    if (words[element.dataset.uiI18n]) element.textContent = words[element.dataset.uiI18n];
  });
  const fileInput = $('review-photo');
  fileInput?.setAttribute('aria-label', words.file_label);
  const fileName = $('photo-file-name');
  if (fileName) fileName.textContent = fileInput?.files?.[0]?.name || words.file_none;
}

$('photo-browse')?.addEventListener('click', () => $('review-photo')?.click());
$('review-photo')?.addEventListener('change', applyUiLanguage);
$('review-form')?.addEventListener('reset', () => setTimeout(applyUiLanguage, 0));

function applyLang() {
  document.documentElement.lang = LANGS[li];
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('.lang button').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === LANGS[li]);
  });
  priceOut.textContent = yen(Number(form.elements.price.value));
  menuList.innerHTML = dishes.map(dishHtml).join('');
  applyUiLanguage();
  applyFilter();
  renderReviews();
  renderOrder();
}

document.querySelectorAll('.lang button').forEach(button => {
  button.addEventListener('click', () => {
    li = LANGS.indexOf(button.dataset.lang);
    try { localStorage.setItem('lang', LANGS[li]); } catch (_) {}
    applyLang();
  });
});

function matches(x) {
  const fields = form.elements;
  const spice = fields.spice.value;
  const taste = fields.taste.value;
  const kcal = fields.kcal.value;
  return x.p <= Number(fields.price.value)
    && (spice === 'any' || (spice === 'none' ? x.s === 0 : x.s <= 2))
    && (taste === 'any' || x.t.includes(taste))
    && (kcal === 'any' || x.k <= Number(kcal))
    && !(fields.noalc.checked && x.a);
}

function applyFilter() {
  let count = 0;
  [...menuList.children].forEach(row => {
    const visible = matches(dishes[Number(row.dataset.id)]);
    row.hidden = !visible;
    if (visible) count++;
  });
  status.textContent = count ? foundText(count)[li] : t('none');
}

['input', 'change'].forEach(eventName => form.addEventListener(eventName, applyFilter));

form.elements.price.addEventListener('input', () => {
  priceOut.textContent = yen(Number(form.elements.price.value));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  applyFilter();
  $('menu').scrollIntoView({behavior: 'smooth'});
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    priceOut.textContent = yen(Number(form.elements.price.value));
    applyFilter();
  });
});

try {
  const savedLang = localStorage.getItem('lang');
  li = LANGS.includes(savedLang) ? LANGS.indexOf(savedLang) : 0;
} catch (_) {}
applyLang();
loadSupabaseReviews();
