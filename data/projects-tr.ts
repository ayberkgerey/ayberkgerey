/**
 * Turkish project copy, kept for a later locale switch. The live site is English-only.
 */
import type { Project, TechStackItem } from "@/types/content";

export type ProjectCopy = {
  title?: string;
  summary?: string;
  kind?: string;
  diagram?: { alt: string; caption?: string };
  coverImage?: { alt: string; caption?: string };
  screenshots?: { alt: string; caption?: string }[];
  stack?: TechStackItem[];
  sections?: Project["sections"];
};

export function applyProjectCopy(project: Project, copy?: ProjectCopy): Project {
  if (!copy) return project;
  return {
    ...project,
    title: copy.title ?? project.title,
    summary: copy.summary ?? project.summary,
    kind: copy.kind ?? project.kind,
    coverImage:
      project.coverImage && copy.coverImage
        ? { ...project.coverImage, ...copy.coverImage }
        : project.coverImage,
    diagram:
      project.diagram && copy.diagram ? { ...project.diagram, ...copy.diagram } : project.diagram,
    screenshots: project.screenshots?.map((image, index) =>
      copy.screenshots?.[index] ? { ...image, ...copy.screenshots[index] } : image,
    ),
    stack: copy.stack ?? project.stack,
    sections: copy.sections ?? project.sections,
  };
}

const ecommerce: ProjectCopy = {
  title: "AWS üzerinde e-ticaret sipariş güvenilirliği",
  summary:
    "Bildirim gecikse bile siparişi kabul eden bir hat. Terraform ile tanımlı SQS, Lambda ve SNS; geçici hatalar yeniden denenir, üç denemeden sonra mesaj dead-letter kuyruğuna alınır.",
  kind: "Vaka çalışması",
  diagram: {
    alt: "Sipariş güvenilirliği mimarisi: yerel gönderici betikler SQS sipariş kuyruğuna yazar, Lambda toplu işi işler, SNS kabul edilen siparişleri duyurur, üç alımdan sonra başarısız mesajlar dead-letter kuyruğuna geçer, CloudWatch Logs sonucu kaydeder.",
    caption:
      "Yerel betikler ödeme adımının yerini tutuyor. SQS siparişi bekletir, tek bir Lambda doğrular ve bildirir; üç denemeden sonra hâlâ düşen mesaj dead-letter kuyruğuna ayrılır.",
  },
  coverImage: {
    alt: "Sipariş güvenilirliği mimarisi: yerel gönderici betikler SQS sipariş kuyruğuna yazar, Lambda toplu işi işler, SNS kabul edilen siparişleri duyurur, üç alımdan sonra başarısız mesajlar dead-letter kuyruğuna geçer, CloudWatch Logs sonucu kaydeder.",
  },
  screenshots: [
    {
      alt: "Gönderici betiklerin terminal çıktısı: 500 siparişlik koşunun sonu, ardından kuyruğa kabul edilen başarısız bir sipariş ve SQS mesaj kimliği.",
      caption:
        "SQS, mesaj kimliğini ancak mesajı kabul ettikten sonra döner. 500 siparişlik yük de simüle ettiğim hata da gönderici isteğinin içinde değil, kuyrukta biter.",
    },
    {
      alt: "eu-central-1’deki standart sipariş kuyruğunun Amazon SQS konsolu: SQS yönetimli şifreleme, dört günlük saklama, 60 saniyelik görünürlük zaman aşımı ve açık dead-letter kuyruğu.",
      caption:
        "Lambda başarılı mesajları sildikten sonra sipariş kuyruğu. Görünür sayı sıfır; işleme betikle aynı hızda kaldı.",
    },
    {
      alt: "Sipariş kuyruğunda etkin SQS olay kaynağı eşlemesi olan Lambda işlevi özeti.",
      caption:
        "Sipariş kuyruğunu yalnızca bu işlev tüketiyor. Eşleme açık; dead-letter kuyruğunda tetikleyici yok.",
    },
    {
      alt: "Kabul edilen siparişler için JSON satırları gösteren CloudWatch Logs akışı; sipariş kimliği ve SQS mesaj kimliği var, müşteri e-postası yok.",
      caption: "İşlenen her mesaj için bir kabul satırı. Bu akıştaki çağrılar yaklaşık 16–25 ms sürdü.",
    },
    {
      alt: "Lambda İzleme sekmesi: 509 çağrı, yüzde 100 başarı, sıfır throttle, en fazla 5 eşzamanlı çalışma, Errors sıfır.",
      caption:
        "Bilinçli hatada Errors sıfır kaldı; işlev bunu kısmi toplu öğe hatası olarak döndürdü. Kanıt log satırı ve dead-letter kuyruğu.",
    },
    {
      alt: "500 siparişlik yükte sipariş kuyruğu izlemesi: gönderilen, alınan ve silinen sayılar birlikte yükselirken görünür mesajlar sıfıra yakın, en eski mesajın yaşı yaklaşık 2,7 dakika.",
      caption:
        "Lambda göndericiye yetiştiği için görünür mesaj birikmedi. En eski mesajın yaşı yine de hareket etti; siparişler kuyrukta bekleyip sonra boşaldı.",
    },
    {
      alt: "Dead-letter kuyruğu yapılandırması: 14 gün saklama, yalnızca kaynak kuyruktan redrive, Lambda tetikleyicisi yok.",
      caption:
        "Dead-letter kuyruğunu kimse otomatik tüketmiyor. Kurtarma, neden düzeldikten sonra operatörün işi.",
    },
    {
      alt: "Simüle edilen hatadan sonra dead-letter kuyruğu izlemesi: görünür mesaj 1’e çıkar, yaş yükselir, alınan ve silinen sayılar sıfır kalır.",
      caption: "Sürekli hata veren mesaj dead-letter kuyruğunda bekledi. Kimse onu otomatik olarak yeniden işlemeye sokmadı.",
    },
  ],
  stack: [
    { name: "Amazon SQS Standard", purpose: "Kalıcı sipariş tamponu. Gönderici, SQS JSON’u kabul edince işini bitirir; işleme sonra gelir" },
    { name: "SQS dead-letter kuyruğu", purpose: "Üç başarısız alımdan sonra mesajı 14 gün tutar. Tüketici yok; kurtarma bilinçli bir adım" },
    { name: "AWS Lambda order-processor", purpose: "Node.js 22: siparişi doğrular, SNS’e yayınlar, yalnızca başarısız kayıtları toplu yanıtta bildirir" },
    { name: "Amazon SNS", purpose: "Doğrulamayı geçen siparişi duyurur. E-posta, `sns_email_endpoint` verilmedikçe kapalı" },
    { name: "CloudWatch Logs", purpose: "Sipariş kimliği, mesaj kimliği ve sonuç içeren JSON satırları. 14 gün saklama. Nöbetçi olmadığı için alarm yok" },
    { name: "IAM execution role", purpose: "Sipariş kuyruğunu tüketir, konuya yayınlar, bu işlevin logunu yazar. Dead-letter kuyruğunu okuyamaz" },
    { name: "Terraform", purpose: "Kuyruk, DLQ, Lambda, SNS, IAM ve log grubunu `eu-central-1` içinde tanımlar. State ve tfvars git’te yok" },
    { name: "Yerel gönderici betikler", purpose: "Ödeme adımının yerini tutar. Yalnızca `sqs:SendMessage`; kimlik AWS CLI zincirinden, depoda anahtar yok" },
  ],
  sections: {
    overview: [
      {
        type: "paragraph",
        text: "Bir e-ticaret şirketi, bildirim veya depo işlemi yavaşlasa bile siparişi kabul edebilmeli. Bu çalışmada senkron bir sipariş akışını küçük bir asenkron hatla değiştirdim: SQS siparişi bekletir, tek bir Lambda işler, SNS kabulü duyurur; üç denemeden sonra hâlâ düşen mesaj dead-letter kuyruğuna ayrılır.",
      },
      {
        type: "paragraph",
        text: "Altyapıyı Terraform ile tanımladım ve `eu-central-1` içinde kurdum. Ödeme arayüzü, ödeme geçidi veya depo sistemi yok. Gönderici yerel bir betik; normal yük, 500 siparişlik ani artış ve bilinçli bir işleme hatası altında hattın nasıl davrandığını göstermek için yeterli.",
      },
    ],
    problem: [
      {
        type: "paragraph",
        text: "Black Friday gibi kısa ve yoğun bir dönemde sipariş alma, müşteri bildirimi ve depo teslimi çoğu zaman tek isteğin içinde yürür. Bu adımlar birlikte başarır ya da birlikte düşer. Alt sistemdeki bir zaman aşımı, aslında sonra da bitirilebilecek bir siparişi düşürür; ani yük her bağımlılığa aynı anda gider; sürekli hata veren mesaj sağlıklı siparişlerle aynı yolda yeniden denenir.",
      },
      {
        type: "table",
        columns: ["İhtiyaç", "Bu çalışmada nasıl gösterdim"],
        rows: [
          ["Alım, alt sistem hatasında ayakta kalır", "SQS mesajı, Lambda SNS’e yayınlamadan önce kabul eder. Gönderici SNS’i beklemez"],
          ["Ani yük bir tamponda bekler", "500 sipariş tek tek gider; işlev yetişirken kuyruk onları emer"],
          ["Geçici hatalar kimse müdahale etmeden yeniden denenir", "Görünürlük zaman aşımı 60 saniye, en fazla alma sayısı 3"],
          ["Kalıcı hatalar ana kuyruğu terk eder", "Üç alımdan sonra SQS mesajı, tüketicisi olmayan dead-letter kuyruğuna taşır"],
          ["Operatör birikimi ve hataları görür", "Kuyruk derinliği, en eski mesajın yaşı ve JSON loglar. Yakalanmış bir hatanın kanıtı Lambda `Errors` değil"],
        ],
      },
      {
        type: "paragraph",
        text: "Kapsam tam bir ticaret platformundan dar. İşlev siparişi doğrular ve bildirim yayınlar. Tampon, asenkron işleme, kısmi toplu hata, yeniden deneme, dead-letter kuyruğu ve operasyonel görünürlük için bu yeterli.",
      },
    ],
    architecture: [
      {
        type: "paragraph",
        text: "Yerel betikler ödeme servisinin yerini tutuyor. Yalnızca `sqs:SendMessage` gerekir. SQS JSON siparişi sakladıktan sonra olay kaynağı eşlemesi işlemciyi en fazla 10 mesajlık toplu işle çağırır. Geçerli sipariş SNS’e sipariş kimliği, ürün, adet, tutar ve `ACCEPTED` durumuyla gider. Yayınlanan mesajda müşteri e-postası yoktur.",
      },
      { type: "heading", text: "Sağlıklı siparişin yolu" },
      {
        type: "list",
        ordered: true,
        items: [
          "`scripts/send-orders.js` standart sipariş kuyruğuna `SendMessage` çağırır. Betiğin işi, SQS mesajı kabul edince biter.",
          "Kuyruk mesajı dört güne kadar saklar. İşleme yetişirken başka göndericiler yazmaya devam edebilir.",
          "Olay kaynağı eşlemesi işlevi en fazla 10 mesajla çağırır.",
          "Her kayıt için işlev gövdeyi ayrıştırır, alanları doğrular ve bir SNS mesajı yayınlar.",
          "İşlev o kayıt için hata kimliği döndürmez. Lambda onu kuyruktan siler.",
          "CloudWatch Logs sipariş kimliği, SQS mesaj kimliği ve `result: accepted` ile bir JSON satırı alır.",
        ],
      },
      { type: "heading", text: "Başarısız siparişin yolu" },
      {
        type: "list",
        ordered: true,
        items: [
          "`scripts/send-failed-order.js` aynı şekli `simulateFailure: true` ile gönderir. Geçersiz gövde aynı yoldan düşer.",
          "İşlev hatayı yalnızca o kayıt için yakalar. Topludaki diğer kayıtlar işlenir.",
          "Dönüş değeri o SQS mesaj kimliğini `batchItemFailures` içinde listeler.",
          "Lambda başarılı kayıtları siler, başarısız olanı 60 saniyelik görünürlük zaman aşımından sonra yeniden görünür yapar.",
          "Üç başarısız alımdan sonra SQS mesajı 14 gün saklayan dead-letter kuyruğuna taşır.",
          "O kuyruğu kimse otomatik tüketmez. Operatör inceler; neden düzelince redrive eder veya salt test mesajını siler.",
        ],
      },
      { type: "heading", text: "Sipariş mesajı" },
      {
        type: "code",
        language: "json",
        caption: "Gönderici gövdesi. simulateFailure yalnızca bu çalışma içindir; gerçek trafik kullanmamalı",
        code: `{
  "orderId": "ORD-1001",
  "customerEmail": "customer@example.com",
  "product": "Laptop",
  "quantity": 1,
  "amount": 1200,
  "simulateFailure": false
}`,
      },
      { type: "heading", text: "Operasyonel varsayılanlar" },
      {
        type: "table",
        columns: ["Ayar", "Değer"],
        rows: [
          ["Bölge", "`eu-central-1`"],
          ["Lambda çalışma zamanı", "Node.js 22, 256 MB, 10 saniye zaman aşımı"],
          ["Görünürlük zaman aşımı", "60 saniye"],
          ["Toplu boyutu", "10, `ReportBatchItemFailures` ile"],
          ["En fazla alma sayısı", "3"],
          ["Ana kuyruk saklama", "4 gün, SQS yönetimli SSE"],
          ["Dead-letter saklama", "14 gün, tüketici yok"],
          ["Log saklama", "14 gün"],
          ["E-posta aboneliği", "`sns_email_endpoint` verilmedikçe kapalı"],
        ],
      },
      {
        type: "paragraph",
        text: "Kuyruk standart kuyruktur, FIFO değil. SQS Standard aynı mesajı birden fazla teslim edebilir. İşlev, bir sipariş kimliği için bildirim yayınladığını hatırlamaz. Başarılı bir `Publish` sonrası zaman aşımı ikinci bir bildirim üretebilir. Tam olarak bir kez işlemek kalıcı bir idempotency kaydı ister; bu projede o ihtiyacı yazıyorum, kuyruğun bunu verdiğini iddia etmiyorum.",
      },
    ],
    implementation: [
      {
        type: "paragraph",
        text: "Terraform kuyrukları, IAM rolünü, Lambda’yı, SNS konusunu ve log grubunu oluşturur. Kaynak adları varsayılan olarak `ecommerce-order-dev`. Lambda log grubu Terraform’da `/aws/lambda/<işlev-adı>` altında yaratılır; işlevin log grubu oluşturma iznine ihtiyacı yoktur. Dağıtım paketinde yalnızca `index.js` var; Node.js 22 çalışma zamanı AWS SDK for JavaScript v3’ü zaten içerir.",
      },
      {
        type: "paragraph",
        text: "İşleyici başarısız siparişi başarılı bir çağrının içinde bildirir. Bu yüzden simüle ettiğim hatada Lambda `Errors` metriği sıfır kalır. Kanıt log satırı ve dead-letter kuyruğudur; Lambda hata sayısı değil.",
      },
      {
        type: "code",
        language: "javascript",
        caption: "src/order-processor/index.js: topluda yalnızca başarısız kayıtları yeniden dene",
        code: `exports.handler = async (event) => {
  const batchItemFailures = [];

  for (const record of event.Records ?? []) {
    try {
      await processRecord(record);
    } catch (error) {
      console.error(
        JSON.stringify({
          messageId: record.messageId,
          result: "failed",
          error: error instanceof Error ? error.message : "Unknown processing error",
        }),
      );
      if (record.messageId) {
        batchItemFailures.push({ itemIdentifier: record.messageId });
      }
    }
  }

  return { batchItemFailures };
};`,
      },
      {
        type: "paragraph",
        text: "`terraform.tfvars` ve yerel state gitignore’da. `terraform init` sonrası `.terraform.lock.hcl` commit edilir; sağlayıcı sürümleri kilitlenir, hesap verisi saklanmaz. Destroy kuyrukları ve içlerindeki mesajları siler. 500 siparişlik koşu Lambda, SQS ve SNS ücretsiz katmanının çok altında kalır. EC2, RDS, NAT Gateway, API Gateway, müşteri yönetimli KMS anahtarı veya CloudWatch alarmı yok.",
      },
    ],
    decisions: [
      { type: "heading", text: "Daha uzun bir istek değil, asenkron ve ayrık" },
      {
        type: "paragraph",
        text: "Senkron çağrı zincirinin bir avantajı var: çağıran, istek bitmeden nihai sonucu öğrenir. O zaman en yavaş bağımlılık verimi belirler ve tek bir zaman aşımı başarısız sipariş olur. Burada gönderici, SQS mesajı kabul edince işini bitirir. Müşteri aynı çağrıda “bildirim gitti” yanıtı almaz; standart kuyruk aynı mesajı birden fazla teslim edebilir. Satış yoğunluğunda siparişi tutmak ve hatayı ayırmak, her alt adımı orijinal istekte cevaplamaktan daha önemli.",
      },
      { type: "heading", text: "FIFO yerine SQS Standard" },
      {
        type: "paragraph",
        text: "FIFO sıralama ve bir tekilleştirme penceresi ekler, verimi düşürür. Bu problem ani yükü emmek ve kötü mesajı ayırmak; müşteri siparişlerini sıkı sırada işlemek değil. FIFO tekilleştirmesi SNS yayınını da tam olarak bir kez yapmaz: işlev yayınlayıp mesajı silmeden çökerse SQS aynı mesajı yine teslim eder. Standart kuyruk en az bir kez teslimi görünür kılar.",
      },
      { type: "heading", text: "Dead-letter kuyruğu, en fazla 3 alma" },
      {
        type: "paragraph",
        text: "Üç alma, kısa bir işleme hatasını karşılar. 60 saniyelik görünürlük zaman aşımı denemeleri sıkı bir döngü yerine birkaç dakikaya yayar. Dead-letter’da 14 gün, operatöre inceleme süresi verir. O kuyrukta otomatik tüketici, sürekli hata veren mesajı yeniden işlemeye sokar.",
      },
      { type: "heading", text: "Tek Lambda ve kısmi toplu yanıt" },
      {
        type: "paragraph",
        text: "İş adımı doğrulama ve bir bildirim. İkinci işlev, ikinci kuyruk veya Step Functions, korunacak ikinci bir iş sistemi olmadan parça ekler. On mesajlık çağrının tümünü düşürmek iyi siparişleri de yeniden dener ve onları yeniden yayınlayabilir. `ReportBatchItemFailures` yalnızca başarısız mesajı dener. İşlev VPC’de değil; NAT Gateway yok.",
      },
      { type: "heading", text: "Başka bir kuyruk yerine SNS" },
      {
        type: "paragraph",
        text: "Kuyruk başka bir işçi ve başka bir yeniden deneme politikası demektir. Bildirim, doğrulamayı geçmiş bir sipariş hakkındaki bir gerçektir. EventBridge birçok ürünün geniş bir olay yolunu süzmesi gerektiğinde uygundur; bu çalışmada bir gönderici ve bir olay tipi var.",
      },
      { type: "heading", text: "Idempotency yazıldı, inşa edilmedi" },
      {
        type: "paragraph",
        text: "Üretimde işlemci, bildirimi nihai saymadan önce sipariş kimliğini kalıcı bir depoda kaydeder. Bunun alışılmış AWS aracı DynamoDB. Tabloyu dışarıda bırakmak kalan boşluğu açık tutar: bu hat aynı sipariş için iki bildirim üretebilir. Yarım bırakılmış bir kilit, tam olarak bir kez işlemeye benzemez.",
      },
    ],
    testing: [
      {
        type: "paragraph",
        text: "Komutlar 10 geçerli sipariş, sonra 500, sonra `simulateFailure: true` olan bir sipariş gönderdi. SQS Standard aynı mesajı birden fazla teslim edebilir; bir sipariş için iki bildirim, testi başarısız saymaz.",
      },
      {
        type: "table",
        columns: ["Senaryo", "Komut", "Koşunun gösterdiği"],
        rows: [
          ["A — normal işleme", "`node send-orders.js 10`", "Mesaj başına bir `accepted` log satırı; ana kuyruk yaklaşık sıfır görünüre döndü; dead-letter boş kaldı"],
          ["B — ani yük", "`node send-orders.js 500`", "Lambda 509 çağrı, %100 başarı, sıfır throttle, tepe eşzamanlılık 5, ortalama süre yaklaşık 100 ms. Görünür mesaj grafiği sıfıra yakındı; en eski mesajın yaşı yine de yaklaşık 2,7 dakikaya çıktı"],
          ["C — işleme hatası", "`node send-failed-order.js`", "Betik yine `submitted` yazdı. Üç alımdan sonra mesaj `ecommerce-order-dev-order-dlq` içindeydi. Lambda `Errors` sıfır kaldı"],
          ["D — kurtarma", "İncele, sonra sil veya redrive et", "Yönetilen redrive gövdeyi değiştirmeden kopyalar. `simulateFailure` hâlâ `true` iken redrive üç kez daha düşer. Test mesajını inceledikten sonra sil"],
        ],
      },
      {
        type: "paragraph",
        text: "Kuyruk boşken `NumberOfEmptyReceives` yükselir çünkü olay kaynağı eşlemesi işlenecek bir şey yokken de SQS’i tarar. Boş alma, başarısız sipariş değildir. Gönderici siparişleri tek tek yazar ve her sipariş onlarca milisaniye sürer; Lambda betiğe yetişti. Görünür mesaj birikimi, gönderici tüketiciden hızlıyken oluşur; burada işe yarayan kanıt, gönderilen, alınan ve silinen sayıların birlikte yükselmesi.",
      },
    ],
    security: [
      {
        type: "list",
        items: [
          "İşlev `ecommerce-order-dev-order-processor` rolünü üstlenir. Kaynakta, Lambda ortam değişkenlerinde veya Terraform’da erişim anahtarı yok.",
          "Satır içi politika üç ifade: sipariş kuyruğunu tüket, konuya yayınla, bu işlevin log grubuna yaz. Kuyruk tüketimi ile bildirim ayrıdır; birini değiştirmek diğerini genişletmez.",
          "Rol dead-letter mesajlarını okuyamaz veya silemez. Redrive operatörün kimliğini kullanır.",
          "Kuyruk, dead-letter kuyruğu ve konu hesaba özel. Genel kuyruk politikası yok, `Principal: \"*\"` yok.",
          "Siparişler dururken SQS yönetimli şifreleme ile korunur, müşteri yönetimli KMS anahtarı değil.",
          "İşlev müşteri e-postasını veya ham gövdeyi loglamaz. SNS de e-postayı çıkarır. Adres yine doğrulanır ki bozuk yük reddedilsin.",
          "`simulateFailure` mesaj gövdesindeki bir test kontrolüdür. Kuyruğa gönderebilen herkes onu açabilir. Yetkilendirme değildir; gerçek siparişlerden önce kaldırılmalıdır.",
        ],
      },
      {
        type: "paragraph",
        text: "Terraform state yerel. State dosyası kaynak kimliklerini ve ayarlandıysa bildirim e-postasını içerebilir. Gitignore’da. `.terraform.lock.hcl` sağlayıcı sürümlerini kilitler, hesap verisi içermez.",
      },
    ],
    lessons: [
      {
        type: "list",
        items: [
          "Kabul ile işleme ayrı adımlar. SQS, işlevin sonra reddedeceği bir sipariş için mesaj kimliği dönebilir.",
          "Yakalanmış hata Lambda hatası değildir. Kanıt olarak `Errors` değil log satırı ve dead-letter kuyruğunu kullan.",
          "SQS Standard en az bir kez teslim eder. Başarılı bir SNS yayınından sonra zaman aşımı aynı siparişi yeniden işleyebilir.",
          "FIFO bildirimi tam olarak bir kez yapmazdı ve bu çalışmanın göstermek istediği dersi gizlerdi.",
          "Boş alma tarama, başarısız sipariş değil.",
          "Kurtarma bir operasyon, platformun başka bir parçası değil. Redrive için ek kuyruk veya işlev eklenmedi.",
        ],
      },
    ],
    future: [
      {
        type: "list",
        items: [
          "Bildirim nihai sayılmadan önce yazılan bir DynamoDB idempotency kaydı.",
          "Dağıtım paketinin içinde `@aws-sdk/client-sns` sabitlemek ki çalışma zamanı güncellemesi host’taki SDK’yı değiştirmesin.",
          "Sonraki sürüm depo veya ödeme API’si çağırırsa olay kaynağı en fazla eşzamanlılığı.",
          "Nöbetçi bir hedef olunca CloudWatch alarmları.",
          "İşlev gerçek sipariş işlemeden önce `simulateFailure` kaldırmak.",
        ],
      },
    ],
  },
};

const sip: ProjectCopy = {
  title: "AWS üzerinde sunucusuz görüntü işleme",
  summary:
    "Statik bir sayfa JPEG, PNG veya WebP dosyasını S3’e yükler. Tek bir Lambda, ikinci kovaya küçük resim ve daha küçük bir WebP yazar. Uygulama sunucusu yok; tarayıcıda kalıcı AWS anahtarı da yok.",
  kind: "Vaka çalışması",
  screenshots: [
    {
      alt: "İşlemeden sonra statik site: 272 KB JPEG, 300 x 200 küçük resme 14,6 KB ve 960 x 640 WebP’ye 155 KB dönüştü; çıktı nesne anahtarları sayfada.",
      caption:
        "İki türev de sayfaya döndü. Çıktı anahtarları yükleme adından türetilir; istemci kovayı listelemez.",
    },
    {
      alt: "eu-central-1 AWS konsolunda üç S3 kovası: sip-input-a7k2, sip-output-a7k2 ve sip-web-a7k2. Girdi ve çıktı özel kalır; site kovası ayrıdır.",
      caption:
        "eu-central-1’de üç kova. Girdi ve çıktı genel erişimi engeller. Site kovası yalnızca statik sayfayı barındırır.",
    },
  ],
  coverImage: {
    alt: "İşlemeden sonra statik site: 272 KB JPEG, 300 x 200 küçük resme 14,6 KB ve 960 x 640 WebP’ye 155 KB dönüştü; çıktı nesne anahtarları sayfada.",
  },
  stack: [
    { name: "S3 girdi kovası", purpose: "`uploads/` altında özel orijinaller. O önekte Object Created, işi başlatan tek olay" },
    { name: "S3 çıktı kovası", purpose: "Özel `thumbnails/` ve `optimized/` nesneleri; olay bildirimi yok, sonuçlar işleve geri giremez" },
    { name: "S3 site kovası", purpose: "Sayfa, stil ve istemci için statik barındırma. Genel okuma bu dosyalarla sınırlı" },
    { name: "Lambda process-image", purpose: "arm64 üzerinde tek Node.js işlevi: bir nesne indirir, iki WebP türev yazar, sonucu loglar" },
    { name: "Sharp", purpose: "300×300 içinde küçük resim, 1200 px genişlik, WebP kalite 80, yeniden boyuttan önce EXIF döndürme" },
    { name: "Cognito identity pool", purpose: "Kısa ömürlü kimlikle değişen misafir kimlikleri. JavaScript’te erişim anahtarı yok" },
    { name: "IAM", purpose: "İşlev ve tarayıcı için ayrı roller; her biri gerçekten dokunduğu önekle sınırlı" },
    { name: "CloudWatch Logs", purpose: "7 gün tutulan işlev logları: anahtar, hata adı, süre ve bellek" },
  ],
  sections: {
    overview: [
      {
        type: "paragraph",
        text: "Bu proje, özellik yazıldıktan sonraki bulut işiyle ilgili: bir isteğe nasıl güvenilir, veri nerede durabilir, iş varken ne çalışır, kimse kullanmazken maliyeti nedir.",
      },
      {
        type: "paragraph",
        text: "eu-central-1’deki statik sayfa JPEG, PNG veya WebP kabul eder. Orijinal `sip-input-a7k2` içine düşer. `process-image` işlevi küçük resim ve daha küçük bir WebP’yi `sip-output-a7k2` içine yazar. Sayfa bu iki nesneyi bekler ve gösterir. Uygulama sunucusu yok. Kaynak ekran görüntülerindeki hesap kimlikleri maskeli.",
      },
    ],
    problem: [
      {
        type: "table",
        columns: ["Sınır", "Nasıl görünür"],
        rows: [
          ["Yazma ve okuma", "Sayfa bir öneke orijinal koyabilir ve yalnızca iki sonuç önekini okuyabilir"],
          ["İşlev ve site", "İşlev orijinalleri okur ve sonuç yazar. Kovaları listeleyemez, siteyi okuyamaz"],
          ["Genel ve özel", "Site herkese açık okunur. Görüntüler okunmaz"],
          ["Boşta maliyet", "İşleme bir nesne geldiği için başlar, o nesne bitince durur"],
          ["Veritabanı yok", "Çıktı adları girdi adından türetilir; sayfa kovayı listelemeden sonucu bulur"],
        ],
      },
    ],
    architecture: [
      {
        type: "paragraph",
        text: "Site üçüncü bir kovada duruyor çünkü girdi ve çıktı kovaları genel erişimi engeller. Genel HTML okumayı özel görüntülerle karıştırmak, görüntü kovalarını zayıflatır.",
      },
      { type: "heading", text: "İstek yolu" },
      {
        type: "list",
        ordered: true,
        items: [
          "Ziyaretçi S3 sitesinde bir görüntü seçer.",
          "Sayfa Cognito identity pool’dan misafir kimliği ister ve geçici kimlik alır.",
          "Sayfa girdi kovasına `uploads/{id}-{name}.ext` PUT eder.",
          "`uploads/` üzerinde S3 ObjectCreated `process-image`’i çağırır.",
          "Lambda GetObject, Sharp (iki WebP türev), `thumbnails/` ve `optimized/` altına PutObject.",
          "Sayfa her iki anahtarı HeadObject ile yoklar, sonra GetObject, önizleme ve indirme gösterir.",
        ],
      },
      { type: "heading", text: "Nesne anahtarı sözleşmesi" },
      {
        type: "paragraph",
        text: "`uploads/2f1e9c0a-…-harbor.jpg` gibi bir yükleme `thumbnails/2f1e9c0a-…-harbor.webp` ve `optimized/2f1e9c0a-…-harbor.webp` olur. Sayfa ve işlev aynı kuralı paylaşır. Sayfa hiç `ListBucket` çağırmaz.",
      },
      {
        type: "paragraph",
        text: "Kimlik `crypto.getRandomValues` ile üretilir çünkü S3 site uçları HTTP’dir ve `crypto.randomUUID` yalnızca güvenli bağlamda vardır.",
      },
      { type: "heading", text: "Bu tasarımın dışarıda bıraktığı" },
      {
        type: "paragraph",
        text: "API Gateway, ikinci bir Lambda, DynamoDB ve uygulama sunucusu bu akış için gerekmez. İş durumu, iki çıktı nesnesinin varlığıdır. Ön imzalı URL API’si de sağlamdır ama ek işlev ve API Gateway ister; bu projenin sınırı dışında. Depodaki hiçbir şey AWS kaynağı yaratmaz; kaynakları konsolda oluşturdum.",
      },
    ],
    implementation: [
      {
        type: "paragraph",
        text: "İşlev arm64 üzerinde Node.js 26.x, Zip paketi. İşleyici `index.handler`. `OUTPUT_BUCKET` `sip-output-a7k2`. Sharp, paketleme anında Linux arm64 için kurulur ki Lambda ikilisi macOS derlemesi olmasın.",
      },
      {
        type: "paragraph",
        text: "Yalnızca JPEG, PNG ve WebP. En boy oranı korunur. Telefon fotoğrafları yan yatmasın diye `rotate()` yeniden boyuttan önce çalışır. Girdi 100 milyon pikselle sınırlı. Bozuk dosya `InvalidImageError` olur, yeniden denenmez. S3 veya SDK hatası yeniden fırlatılır ki Lambda denesin. Olay kovası çıktı kovasıysa kayıt yok sayılır.",
      },
      {
        type: "code",
        language: "javascript",
        caption: "lambda/index.js: sayfayla paylaşılan çıktı anahtarları",
        code: `export function outputKeys(sourceKey) {
  const fileName = sourceKey.split("/").pop() || "image";
  const dot = fileName.lastIndexOf(".");
  const base = (dot === -1 ? fileName : fileName.slice(0, dot)) || "image";
  return {
    thumbnailKey: \`thumbnails/\${base}.webp\`,
    optimizedKey: \`optimized/\${base}.webp\`,
  };
}`,
      },
      {
        type: "table",
        columns: ["Ayar", "Kurulu değer"],
        rows: [
          ["Bellek", "128 MB (kayıtlı bir koşu 456 ms sürdü, 118 MB kullandı)"],
          ["Zaman aşımı", "30 saniye"],
          ["Mimari", "arm64"],
          ["Tetikleyici", "`sip-input-a7k2` üzerinde Object Created, önek `uploads/`, sonek `.jpg`, `.jpeg`, `.png`, `.webp`"],
        ],
      },
      {
        type: "paragraph",
        text: "Sayfa, Cognito’dan kimlik istemeden önce görüntü olmayanları ve 10 MB üzerini reddeder. Beklerken HeadObject’in 403 veya 404 dönmesi henüz hazır değil demektir: misafir rolünde `ListBucket` yoktur ve listeleme yasakken S3 eksik nesne için bu durumları kullanır. Yoklama en fazla 60 saniye sürer.",
      },
    ],
    decisions: [
      { type: "heading", text: "Tek değil, iki görüntü kovası" },
      {
        type: "paragraph",
        text: "Girdiyi çıktıdan ayırmak, hattın kendi kendini tetiklemesini engeller. Çıktı kovasında olay bildirimi yoktur; işlev ayrıca olay kovası çıktı kovasıysa yok sayar ki sonradan konsol değişikliği döngü yaratmasın.",
      },
      { type: "heading", text: "JavaScript’te anahtar yerine Cognito misafirleri" },
      {
        type: "paragraph",
        text: "Sayfadaki IAM erişim anahtarlarını reddettim. Genel `PutObject` kova politikasını da reddettim. API Gateway artı ön imzalı URL için ikinci Lambda, API zaten varken sağlam bir tasarımdır; bu projede o yüzeyi eklemedim. Ön yüzdeki identity pool kimliği bir tanımlayıcıdır, erişim anahtarı değil.",
      },
      { type: "heading", text: "Durum tablosu yerine belirleyici anahtarlar" },
      {
        type: "paragraph",
        text: "Sayfa anahtarı yüklemeden önce seçer. Lambda çıktı anahtarlarını aynı temel addan türetir. Misafir rolünün `s3:ListBucket` ihtiyacı yoktur.",
      },
      { type: "heading", text: "Site kovası veri yolunun dışında" },
      {
        type: "paragraph",
        text: "Statik barındırma yalnızca HTML, CSS ve JavaScript’in genel okunmasını ister. O politika orijinallere veya türetilere uygulanmaz.",
      },
    ],
    testing: [
      {
        type: "paragraph",
        text: "Görüntü dönüşümlerini dağıtımdan önce yerelde Sharp ile kontrol ettim. 1600×900 görüntü 300×169 küçük resim ve 1200×675 optimize görüntü olur. 200×100 görüntü 200×100 kalır. 900×1600 görüntü 169×300 küçük resim olur; optimize kopya zaten 1200 px altındaysa 900 px genişlikte kalır. Geçersiz baytlar reddedilir.",
      },
      {
        type: "table",
        columns: ["Kontrol", "Beklenen"],
        rows: [
          ["Site üzerinden JPEG, PNG ve WebP", "İlerleme, sonra her iki WebP indirmesi; girdi `uploads/` ve çıktı `thumbnails/` ile `optimized/` içinde eşleşen nesneler"],
          ["CLI ile `.jpg` yapılmış PDF veya metin", "İşlev `InvalidImageError` veya atlanan dosya tipi loglar; yeniden deneme döngüsü yok"],
          ["Boş Lambda test olayı `{}`", "Sıfır kayıt, çağrı başarılı"],
          ["Çıktı kovasına dosya koy", "Lambda çalışmaz"],
          ["Girdi CORS’ta yanlış site kaynağı", "Tarayıcı yüklemeyi engeller"],
        ],
      },
      {
        type: "paragraph",
        text: "README’deki başarılı sayfa koşusu: 272 KB JPEG, 300×200 küçük resme 14,6 KB ve 960×640 WebP’ye 155 KB dönüştü.",
      },
    ],
    security: [
      {
        type: "list",
        items: [
          "Girdi ve çıktı kovaları genel erişimi engeller. Kova politikaları boş. Şifreleme SSE-S3. Nesne sahipliği kova sahibi zorunlu ki Lambda misafir rolünün yüklediği nesneyi okuyabilsin.",
          "Misafir rolü `uploads/*` üzerine `PutObject`, `thumbnails/*` ve `optimized/*` üzerine `GetObject` yapabilir. Kova listeleyemez, orijinal okuyamaz, çıktı öneklerine yazamaz.",
          "İşlev rolü `uploads/*` üzerinde `GetObject` ve iki çıktı önekinde `PutObject` ile log yazabilir. Hiçbir rol kova listeleyemez.",
          "Girdi ve çıktı kovalarındaki CORS site kaynağı içindir. CORS’tan geçen istek yine IAM’den geçmek zorundadır.",
          "Sharp her sonucu yeniden kodlar; kamera konumu ve cihaz etiketleri çıktı kovasına kopyalanmaz.",
          "Orijinaller 1 günde, sonuçlar 7 günde dolar. Log saklama 7 gün.",
        ],
      },
      {
        type: "paragraph",
        text: "Siteyi açan ziyaretçi görüntü yükleyebilir ve bu hattın yazdığı türevleri okuyabilir. Başka bir ziyaretçinin orijinalini okuyamaz. Başka bir işlenmiş anahtarı tahmin etmek pratik değildir; anahtarı zaten bilen o işlenmiş görüntüyü okuyabilir. 10 MB kontrolü tarayıcıda çalışır; kullanılabilirlik sınırıdır, IAM sınırı değil.",
      },
    ],
    lessons: [
      {
        type: "list",
        items: [
          "Bulut tasarımı bir servis listesi değil, bir sınır kümesidir.",
          "Tetikleyici Object Created ise yüklemenin başarısı ile işlemenin başlaması aynı gerçektir.",
          "Listeleme yasakken S3 eksik anahtar için 404 değil 403 döner. Sayfa ikisini de henüz hazır değil saymalıdır.",
          "Yükleme isteği `content-type` gönderiyorsa PutObject imzası o başlığı kapsamalıdır.",
          "arm64 Lambda, dizüstü `npm install` çıktısı değil Linux Sharp ikilisini ister.",
        ],
      },
    ],
    future: [
      {
        type: "list",
        items: [
          "Infrastructure as Code. Kaynakları bugün konsolda oluşturuyorum.",
          "Demo girişli kullanıcı isterse aynı identity pool’un önünde Cognito user pool, yine API Gateway olmadan.",
          "Paralel kodlamaya sert tavan olarak `process-image` üzerinde isteğe bağlı ayrılmış eşzamanlılık.",
          "Hesapta AWS Budget uyarısı.",
        ],
      },
    ],
  },
};

const peopledesk: ProjectCopy = {
  title: "PeopleDesk: AWS üzerinde yüksek erişilebilir çalışan yönetimi",
  summary:
    "Application Load Balancer arkasında, iki Erişilebilirlik Alanına yayılmış durumsuz bir Node.js uygulaması. EC2 Auto Scaling grubunda çalışır, Aurora MySQL ile desteklenir; örnek ve veritabanı failover’ını test ettim.",
  kind: "Vaka çalışması",
  diagram: {
    alt: "PeopleDesk AWS mimarisi: kullanıcılar eu-central-1a ve eu-central-1b’ye yayılan bir VPC içindeki Application Load Balancer’a ulaşır. Her bölgede NAT geçitli genel alt ağ, paylaşılan Auto Scaling grubundan EC2 ve Aurora MySQL örneği olan özel alt ağ vardır; iki veritabanı örneği arasında Multi-AZ kurtarma vardır.",
    caption:
      "eu-central-1’de iki Erişilebilirlik Alanı; bölge başına bir NAT geçidi. Uygulama ve veritabanı katmanları özel alt ağlarda.",
  },
  coverImage: {
    alt: "PeopleDesk AWS mimarisi: kullanıcılar eu-central-1a ve eu-central-1b’ye yayılan bir VPC içindeki Application Load Balancer’a ulaşır. Her bölgede NAT geçitli genel alt ağ, paylaşılan Auto Scaling grubundan EC2 ve Aurora MySQL örneği olan özel alt ağ vardır; iki veritabanı örneği arasında Multi-AZ kurtarma vardır.",
  },
  stack: [
    { name: "Amazon VPC", purpose: "İki Erişilebilirlik Alanında iki genel ve iki özel alt ağlı yalıtılmış ağ (10.0.0.0/16)" },
    { name: "Application Load Balancer", purpose: "HTTP :80 üzerinde tek genel giriş, hedef gruba 3000 portundan iletir" },
    { name: "EC2 Auto Scaling", purpose: "İstenen uygulama örneği sayısını her iki özel alt ağda tutar ve düşenleri değiştirir" },
    { name: "NAT Gateway (x2)", purpose: "Özel örneklere yalnızca giden internet, Erişilebilirlik Alanı başına bir tane" },
    { name: "Aurora MySQL", purpose: "Farklı bölgelerde yazıcı ve okuyuculu küme; okuyucu failover hedefi" },
    { name: "Secrets Manager", purpose: "Veritabanı kimliğini ve uç noktayı kodun, AMI’lerin ve user data’nın dışında tutar" },
    { name: "IAM instance role", purpose: "AWS SDK için geçici kimlik, sunucularda erişim anahtarı yok" },
    { name: "Systems Manager Session Manager", purpose: "SSH anahtarı veya açık 22 portu olmadan özel örneklere kabuk" },
    { name: "Node.js 20 ve Express 4", purpose: "Örnek başına tek süreçten durumsuz REST API ve statik ön yüz" },
  ],
  sections: {
    overview: [
      {
        type: "paragraph",
        text: "PeopleDesk, çalışan ve departman yönetimi için bir İK web uygulaması: aranabilir dizin, oluşturma, düzenleme, silme, CSV dışa aktarma ve pano metrikleri. Sistem Durumu sayfası, isteği hangi EC2 örneğinin ve Erişilebilirlik Alanının karşıladığını, canlı sağlık ve hazırlık kontrollerini gösterir.",
      },
      {
        type: "paragraph",
        text: "Uygulamayı bilinçli olarak sade tuttum: Node.js ve vanilla JavaScript, derleme adımı yok. Asıl odak çevresindeki altyapı ve çok bölgeli bir kurulumun pratikte işlemesini sağlayan uygulama kararları.",
      },
    ],
    problem: [
      {
        type: "table",
        columns: ["Hedef", "Nasıl karşılanır"],
        rows: [
          ["Yüksek erişilebilirlik", "ALB arkasında iki Erişilebilirlik Alanında uygulama örnekleri; Multi-AZ kümede Aurora yazıcı ve okuyucu"],
          ["Hata toleransı", "Auto Scaling grubu düşen örnekleri değiştirir. Aurora okuyucuya geçer; uygulama küme yazıcı ucu üzerinden yeniden bağlanır"],
          ["Güvenlik", "Hesaplama ve veritabanı için özel alt ağlar, zincirlenmiş güvenlik grupları, IAM rollü Secrets Manager, SSH yok"],
          ["Ölçek", "Durumsuz uygulama katmanı; örnekler her an eklenip çıkarılabilir"],
          ["İşletilebilirlik", "Ayrı `/health` ve `/ready` uçları, yapılandırılmış JSON loglar, systemd servisi ve betiklenmiş kurulum"],
        ],
      },
    ],
    architecture: [
      {
        type: "paragraph",
        text: "Kurulum eu-central-1 (Frankfurt) içinde. Genel alt ağlarda yalnızca ALB ve NAT geçitleri durur. EC2 örnekleri ve Aurora, genel IP’siz özel alt ağlardadır.",
      },
      { type: "heading", text: "Trafik akışı" },
      {
        type: "list",
        ordered: true,
        items: [
          "Gelen: kullanıcı → Internet Gateway → ALB (HTTP :80) → hedef gruptaki sağlıklı hedef (HTTP :3000).",
          "Veritabanı: EC2 → VPC içinde TCP 3306 üzerinde Aurora küme yazıcı ucu.",
          "Giden: EC2 → aynı bölgedeki NAT geçidi → Internet Gateway; paket kurulumu, Secrets Manager API ve SSM ajanı için.",
        ],
      },
      { type: "heading", text: "Alt ağlar ve yönlendirme" },
      {
        type: "table",
        columns: ["Alt ağ", "Bölge", "CIDR", "Varsayılan yol", "Barındırılan"],
        rows: [
          ["pd-public-1a", "eu-central-1a", "10.0.11.0/24", "Internet Gateway", "ALB düğümü, NAT geçidi A"],
          ["pd-public-1b", "eu-central-1b", "10.0.12.0/24", "Internet Gateway", "ALB düğümü, NAT geçidi B"],
          ["pd-private-1a", "eu-central-1a", "10.0.31.0/24", "NAT geçidi A", "EC2 örneği, Aurora örneği"],
          ["pd-private-1b", "eu-central-1b", "10.0.32.0/24", "NAT geçidi B", "EC2 örneği, Aurora örneği"],
        ],
      },
    ],
    implementation: [
      {
        type: "paragraph",
        text: "Örnek başına tek Node.js süreci hem statik ön yüzü hem REST API’yi 3000 portunda sunar. Sunucu tarafında oturum durumu yok; herhangi bir örnek herhangi bir isteği karşılayabilir, ALB yapışkan oturum olmadan dengeleyebilir. Ön yüz yalnızca göreli URL kullanır; yapılandırma olmadan herhangi bir ALB DNS adının arkasında çalışır.",
      },
      {
        type: "paragraph",
        text: "Açılışta arka uç, veritabanı kimliğini Secrets Manager’dan AWS SDK v3 ile okur; geçici kimlik EC2 örnek profilinden gelir. Örnekteki yapılandırma dosyasında yalnızca secret adı ve bölge durur.",
      },
      {
        type: "code",
        language: "text",
        caption: "Arka uç düzeni",
        code: `backend/
├── server.js          HTTP sunucusu, keep-alive ayarı, zarif kapanış
└── src/
    ├── app.js         istek bağlamı → sağlık → güvenlik başlıkları → /api → statik
    ├── config/        ortam yapılandırması ve Secrets Manager yükleyici
    ├── controllers/   HTTP kaygıları (durum kodları, CSV dışa aktarma)
    ├── services/      iş mantığı ve parametreli SQL
    ├── db/pool.js     bağlantı havuzu, yeniden deneme, failover işleme
    └── middleware/    istek kimliği, erişim logu, merkezi hata işleyici`,
      },
    ],
    decisions: [
      { type: "heading", text: "Erişilebilirlik Alanı başına bir NAT geçidi ve yönlendirme tablosu" },
      {
        type: "paragraph",
        text: "Bir yönlendirme tablosunun yalnızca bir `0.0.0.0/0` hedefi olabilir. Tek paylaşılan özel tabloda her iki bölge bir NAT geçidine bağlı kalır; o bölgeyi kaybetmek, sağlıklı olanın giden erişimini de keser.",
      },
      { type: "heading", text: "Veritabanına bağlı olmayan sağlık kontrolleri" },
      {
        type: "paragraph",
        text: "ALB sağlık kontrolü, Aurora’ya hiç dokunmayan `/health` çağırır. Dokunsaydı kısa bir veritabanı failover’ı her örneğin sağlık kontrolünü birden düşürür, ALB’de sağlıklı hedef bırakmazdı. Veritabanı erişimi ayrı olarak `/ready` ile bildirilir.",
      },
      { type: "heading", text: "Örnek uçları değil, küme yazıcı ucu" },
      {
        type: "paragraph",
        text: "Örnek uçları role değil fiziksel örneğe bağlıdır. Failover sonrası eski yazıcı okuyucu olur; uygulama, Aurora’nın yeni yazıcıya çevirdiği küme ucuna bağlanır.",
      },
      { type: "heading", text: "Failover sırasında güvenli yeniden deneme" },
      {
        type: "paragraph",
        text: "Kırık ve salt okunur bağlantılar havuza geri verilmez, yok edilir. Bağlantı hataları üstel geri çekilmeyle yeniden denenir; sorgu ortası hataları yalnızca idempotent okumalar için denenir çünkü bağlantısını kaybeden bir yazma zaten commit etmiş olabilir. Denemeler bitince API `Retry-After` ile `503` döner.",
      },
    ],
    testing: [
      {
        type: "paragraph",
        text: "Hata senaryolarını kurulu ortamda elle denedim. Depo, ekran görüntüsünde görüleni yalnızca beklenenden ayırır.",
      },
      {
        type: "table",
        columns: ["Test", "Yöntem", "Gözlenen sonuç"],
        rows: [
          ["EC2 örnek hatası", "eu-central-1a örneğini konsoldan durdurdum", "Hedef grup onu çıkardı, uygulama eu-central-1b üzerinden erişilir kaldı, Auto Scaling grubu hedef gruba yeniden katılan bir yedek başlattı"],
          ["Aurora failover", "Kümede elle failover başlattım", "Yazıcı ve okuyucu rolleri uygulama yapılandırması değişmeden yer değiştirdi"],
          ["Failover sonrası toparlanma", "ALB üzerinden Sistem Durumu sayfasını açtım", "`/health` ve `/ready` 200 döndü, Aurora yazıcı olarak erişilirdi, her iki örnek yanıt verdi"],
        ],
      },
      {
        type: "paragraph",
        text: "Ölçmedim: yedekleme süresi ve geçiş sırasında tekil isteklerin düşüp düşmediği. Bu yüzden sıfır kesinti iddia etmiyorum. Henüz otomatik test paketi yok.",
      },
      {
        type: "code",
        language: "bash",
        caption: "Yük dengeleyici dağılımını kontrol",
        code: `for i in $(seq 1 20); do
  curl -s -D - -o /dev/null http://$ALB/health | grep -i x-served-by
done | sort | uniq -c`,
      },
    ],
    security: [
      {
        type: "list",
        items: [
          "Güvenlik grupları zincir: internet → ALB (80) → uygulama (3000) → Aurora (3306); IP aralığı değil güvenlik grubu referansı, kurallar örnek değişiminde ayakta kalır.",
          "Depoda, AMI’lerde veya user data’da kimlik yok. Veritabanı parolası o secret’a sınırlı IAM rolüyle Secrets Manager’da.",
          "Anahtar çifti yok, gelen 22 portu yok. Kabuk erişimi Session Manager ile giden bağlantı üzerinden.",
          "Uygulama veritabanı kullanıcısının yalnızca `SELECT`, `INSERT`, `UPDATE` ve `DELETE` hakkı var; Aurora bağlantıları TLS kullanır.",
          "Helmet güvenlik başlıkları, İçerik Güvenliği Politikası, sıkı girdi doğrulama ve parametreli SQL.",
        ],
      },
      {
        type: "paragraph",
        text: "Bu ortamın bilinen boşlukları: ALB yalnızca HTTP sunar, uygulamada kullanıcı kimliği yok, veritabanı parolası henüz döndürülmüyor.",
      },
    ],
    lessons: [
      {
        type: "list",
        items: [
          "Multi-AZ her katmanı, ağı da kapsar. İki örnek, her iki özel alt ağ tek NAT geçidinden çıkıyorsa yüksek erişilebilirlik vermez.",
          "Sağlık kontrolleri, yük dengeleyicinin düzeltebileceği şeye uymalı.",
          "Aurora’da rol kimlik değildir. Runbook’lar bir örneğin rolünü adından varsaymamalı.",
          "Failover uygulama işidir de: ölü bağlantıları at, DNS’i yeniden çöz, yalnızca güvenli olanı dene.",
          "User data yalnızca ilk açılışta çalışır. Giden yol eksikken önyükleme düştüyse düzeltme ağı onarmak ve Auto Scaling’in taze örnek açmasına bırakmaktır.",
          "Bazı ayarlar yaratılışta kilitlenir. Aurora kümesi başka VPC’ye taşınamaz; yaratmadan önce VPC ve alt ağ grubunu kontrol etmek yeniden kurulumu kurtarır.",
        ],
      },
    ],
    future: [
      {
        type: "list",
        items: [
          "Tüm ortam için Terraform ile Infrastructure as Code.",
          "ACM sertifikalı HTTPS, HTTP’den HTTPS’e yönlendirme ve AWS WAF.",
          "CloudWatch logları, alarmlar ve pano.",
          "Okuyucu ucuna okuma/yazma ayırımı ve RDS Proxy.",
          "Otomatik testli CI/CD ve yuvarlanan dağıtımlar.",
          "Secrets Manager ve SSM için VPC arayüz uçları, secret döndürme.",
        ],
      },
    ],
  },
};

const terraform: ProjectCopy = {
  title: "Terraform çalışma defteri",
  summary:
    "AWS üzerinde küçük Terraform yapılandırmalarından oluşan bir çalışma defteri: ilk kaynaktan modüllere, dinamik bloklara, ortama özel değişkenlere ve uzak S3 backend’e.",
  kind: "Çalışma defteri",
  stack: [
    { name: "Terraform", purpose: "Altyapı tanımları, planlar ve apply" },
    { name: "AWS sağlayıcısı", purpose: "eu-central-1 kaynakları: VPC, EC2, Elastic IP, güvenlik grupları, IAM ve RDS" },
    { name: "Amazon S3", purpose: "Uzak state backend deneyi" },
  ],
  sections: {
    overview: [
      {
        type: "paragraph",
        text: "Depodaki her klasör bir Terraform kavramını, kendi başına planlanıp uygulanıp yok edilebilecek en küçük yapılandırmayla ayırır. Öğrenme referansıdır; üretim modül kütüphanesi değil.",
      },
    ],
    implementation: [
      {
        type: "table",
        columns: ["Konu", "Ne kapsar"],
        rows: [
          ["first-resource, ec2, eip", "Sağlayıcı kurulumu, ilk kaynak ve Elastic IP bağlama"],
          ["variables, vars", "Tipli değişkenler ve test/prod için ortama özel `.tfvars`"],
          ["count-demo, count-advc", "`count` ile bir bloktan birkaç kaynak"],
          ["dep", "Açık `depends_on` sırası ve veri kaynağıyla var olan örneklere bakma"],
          ["dynamic, sg", "`dynamic` bloklarla güvenlik grubu kuralları üretme"],
          ["modules", "Kaynakları modüle çıkarma ve çıktılarını okuma"],
          ["iam, rds", "IAM kullanıcıları, özel politikalar ve ilk RDS örneği"],
          ["import", "Var olan altyapıyı Terraform yönetimine alma"],
          ["backend", "State’i S3’te uzak tutma"],
          ["challange1–3", "Yukarıdakileri birleştiren alıştırmalar; ayrı web ve veritabanı modülleriyle biter"],
        ],
      },
      {
        type: "code",
        language: "hcl",
        caption: "dynamic/main.tf: değişkendeki her port için bir giriş kuralı",
        code: `variable "ingressrules" {
  type    = list(number)
  default = [80, 443]
}

resource "aws_security_group" "webtraffic" {
  name = "Allow HTTPS"

  dynamic "ingress" {
    iterator = port
    for_each = var.ingressrules
    content {
      from_port   = port.value
      to_port     = port.value
      protocol    = "TCP"
      cidr_blocks = ["0.0.0.0/0"]
    }
  }
}`,
      },
    ],
  },
};

export const projectCopyByLocale: Record<"tr", Record<string, ProjectCopy>> = {
  tr: {
    "ecommerce-order-reliability": ecommerce,
    "serverless-image-processing": sip,
    "peopledesk-high-availability-aws": peopledesk,
    "terraform-learning-log": terraform,
  },
};
